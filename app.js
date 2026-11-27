const STORAGE = { meals: 'mealnotes.meals.v1', key: 'mealnotes.geminiKey.v1', goal: 'mealnotes.calorieGoal.v1', model: 'mealnotes.model.v1' };
const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const $ = (selector) => document.querySelector(selector);
const byId = (id) => document.getElementById(id);
const todayKey = () => { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`; };
const readMeals = () => { try { const data = JSON.parse(localStorage.getItem(STORAGE.meals) || '[]'); return Array.isArray(data) ? data : []; } catch { return []; } };
let meals = readMeals();
let selectedPhoto = null;
let previewUrl = null;
let draft = null;
let toastTimer = null;
let installPromptEvent = null;

function saveMeals() { localStorage.setItem(STORAGE.meals, JSON.stringify(meals)); }
function escapeHTML(value) { return String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
function number(value) { const parsed = Number(value); return Number.isFinite(parsed) && parsed > 0 ? parsed : 0; }
function rounded(value) { return Math.round(number(value)); }
function formatDate(date) { return new Intl.DateTimeFormat(undefined,{weekday:'short',month:'long',day:'numeric'}).format(date); }
function toast(message) { const node=byId('toast'); node.textContent=message; node.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>node.classList.remove('show'),2800); }
function itemTotals(items=[]) { return items.reduce((acc,item)=>({calories:acc.calories+number(item.calories),protein:acc.protein+number(item.protein_g),carbs:acc.carbs+number(item.carbs_g),fat:acc.fat+number(item.fat_g)}),{calories:0,protein:0,carbs:0,fat:0}); }
function mealTotals(meal) { if (Array.isArray(meal.items) && meal.items.length) return itemTotals(meal.items); return {calories:number(meal.calories),protein:number(meal.protein),carbs:number(meal.carbs),fat:number(meal.fat)}; }
function iconFor(type) { return ({Breakfast:'☀',Lunch:'◉',Dinner:'☾',Snack:'✿'})[type] || '◉'; }
function render() {
  const today = todayKey();
  byId('today-date').textContent = formatDate(new Date());
  byId('today-label').textContent = new Intl.DateTimeFormat(undefined,{month:'long',year:'numeric'}).format(new Date()).toUpperCase() + ' · YOUR FOOD JOURNAL';
  const dayMeals = meals.filter(meal=>meal.date===today).sort((a,b)=>b.createdAt-a.createdAt);
  const totals=dayMeals.reduce((acc,meal)=>{const t=mealTotals(meal);return {calories:acc.calories+t.calories,protein:acc.protein+t.protein,carbs:acc.carbs+t.carbs,fat:acc.fat+t.fat};},{calories:0,protein:0,carbs:0,fat:0});
  byId('total-calories').textContent=rounded(totals.calories).toLocaleString();
  byId('total-protein').textContent=rounded(totals.protein).toLocaleString(); byId('total-carbs').textContent=rounded(totals.carbs).toLocaleString(); byId('total-fat').textContent=rounded(totals.fat).toLocaleString();
  const goal=number(localStorage.getItem(STORAGE.goal));
  byId('calorie-goal-label').textContent=goal?`${rounded(totals.calories).toLocaleString()} of ${rounded(goal).toLocaleString()} kcal`:'Set a daily goal in settings';
  byId('calorie-progress').style.width=goal?`${Math.min(100,(totals.calories/goal)*100)}%`:'0%';
  byId('meal-count').textContent=`${dayMeals.length} ${dayMeals.length===1?'meal':'meals'} logged`;
  byId('empty-state').hidden=dayMeals.length>0; byId('clear-day').hidden=dayMeals.length===0;
  byId('diary-list').innerHTML=dayMeals.map(meal=>{
    const t=mealTotals(meal); const detail=(meal.items||[]).map(i=>i.name).join(' · ');
    const time=new Date(meal.createdAt).toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'});
    return `<article class="meal-entry"><div class="meal-icon" aria-hidden="true">${iconFor(meal.type)}</div><div class="meal-main"><div class="meal-title-row"><span class="meal-title">${escapeHTML(meal.name||'Meal')}</span><span class="meal-type">${escapeHTML(meal.type||'Meal')}</span></div><div class="meal-meta">${detail?escapeHTML(detail):time}</div></div><div class="meal-nutrition"><span class="meal-kcal">${rounded(t.calories)} kcal</span><span class="meal-macros">P ${rounded(t.protein)} · C ${rounded(t.carbs)} · F ${rounded(t.fat)}g</span></div><button class="entry-delete" type="button" aria-label="Delete ${escapeHTML(meal.name||'meal')}" data-delete="${escapeHTML(meal.id)}">×</button></article>`;
  }).join('');
}
function openDialog(dialog) { if (typeof dialog.showModal==='function') dialog.showModal(); else dialog.setAttribute('open',''); }
function closeDialog(dialog) { if (typeof dialog.close==='function') dialog.close(); else dialog.removeAttribute('open'); }
function setPhoto(file) {
  if(!file) return;
  if(!file.type.startsWith('image/')) { toast('Please choose an image file.'); return; }
  selectedPhoto=file;
  if(previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl=URL.createObjectURL(file);
  byId('photo-preview').style.backgroundImage=`url("${previewUrl}")`;
  byId('photo-preview').hidden=false; byId('drop-content').hidden=true; byId('remove-photo').hidden=false;
  setStatus('Photo ready. Add a note if helpful, then scan.');
}
function clearPhoto() {
  selectedPhoto=null; if(previewUrl) URL.revokeObjectURL(previewUrl); previewUrl=null;
  byId('photo-preview').hidden=true; byId('photo-preview').style.backgroundImage=''; byId('drop-content').hidden=false; byId('remove-photo').hidden=true; byId('photo-input').value=''; setStatus('');
}
function setStatus(message,error=false) { const node=byId('scan-status'); node.textContent=message; node.classList.toggle('error',error); }
async function makeImagePart(file) {
  const source=await createImageBitmap(file);
  const maxDimension=1280, scale=Math.min(1,maxDimension/Math.max(source.width,source.height));
  const canvas=document.createElement('canvas'); canvas.width=Math.round(source.width*scale); canvas.height=Math.round(source.height*scale);
  const ctx=canvas.getContext('2d',{alpha:false}); ctx.drawImage(source,0,0,canvas.width,canvas.height); source.close();
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.82));
  if(!blob) throw new Error('Could not prepare this photo. Try another image.');
  const base64=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=()=>reject(new Error('Could not read the photo.'));reader.readAsDataURL(blob);});
  return {mimeType:'image/jpeg',data:base64};
}
const nutritionSchema={type:'OBJECT',properties:{mealName:{type:'STRING'},items:{type:'ARRAY',items:{type:'OBJECT',properties:{name:{type:'STRING'},portion:{type:'STRING'},calories:{type:'NUMBER'},protein_g:{type:'NUMBER'},carbs_g:{type:'NUMBER'},fat_g:{type:'NUMBER'}},required:['name','portion','calories','protein_g','carbs_g','fat_g']}},notes:{type:'STRING'}},required:['mealName','items','notes']};
async function scanMeal() {
  const key=localStorage.getItem(STORAGE.key)||'';
  if(!key.trim()) { setStatus('Add your Gemini API key in Settings to scan.',true); openDialog(byId('settings-dialog')); return; }
  if(!selectedPhoto) { setStatus('Choose a meal photo first.',true); return; }
  const button=byId('scan-button'); button.disabled=true; button.innerHTML='<span>◌</span> Estimating…'; setStatus('Preparing your photo…');
  try {
    const image=await makeImagePart(selectedPhoto);
    const note=byId('scan-note').value.trim();
    const prompt=`You are a careful nutrition estimation assistant. Look at this single meal photo and identify visible foods. Estimate realistic edible portion sizes in grams or common household measures, then estimate calories, protein, carbs, and fat for each listed food. Use concise names. Do not pretend hidden oil, sugar, sauces, or ingredients are visible; mention uncertainty in notes and use the user's note when provided. If the meal is unclear, make a reasonable best effort and say what is uncertain. Do not give medical advice. Return ONLY data matching the requested JSON schema. User note: ${note||'none'}`;
    setStatus('Asking Gemini to estimate the meal…');
    const model=(localStorage.getItem(STORAGE.model)||DEFAULT_MODEL).trim()||DEFAULT_MODEL;
    const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key.trim()},body:JSON.stringify({contents:[{role:'user',parts:[{text:prompt},{inline_data:{mime_type:image.mimeType,data:image.data}}]}],generationConfig:{responseMimeType:'application/json',responseJsonSchema:nutritionSchema,temperature:0.2,maxOutputTokens:1200}})});
    const payload=await response.json().catch(()=>({}));
    if(!response.ok){const apiMessage=payload?.error?.message||`Gemini returned status ${response.status}.`;throw new Error(explainApiError(response.status,apiMessage));}
    const text=payload?.candidates?.[0]?.content?.parts?.map(part=>part.text||'').join('');
    if(!text) throw new Error('Gemini returned an empty result. Try another photo.');
    const parsed=JSON.parse(text.replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''));
    const items=Array.isArray(parsed.items)?parsed.items.map(item=>({name:String(item.name||'Food'),portion:String(item.portion||''),calories:number(item.calories),protein_g:number(item.protein_g),carbs_g:number(item.carbs_g),fat_g:number(item.fat_g)})):[];
    if(!items.length) throw new Error('No foods were detected. Try a clearer photo or add a note.');
    draft={name:String(parsed.mealName||'Meal'),type:byId('meal-type').value,items};
    showReview(); setStatus('');
  } catch(error) { setStatus(error.message||'The scan failed. Check your connection and try again.',true); }
  finally { button.disabled=false; button.innerHTML='<span>✦</span> Estimate this meal'; }
}
function explainApiError(status,message) {
  if(status===400||status===404) return `Gemini could not use that model or request. Check the model name in Settings. ${message}`;
  if(status===401||status===403) return 'Gemini rejected the API key. Check it in Settings and make sure Gemini API access is enabled.';
  if(status===429) return 'Google’s free-tier quota or rate limit was reached. Try again later; this app will not switch to paid usage.';
  if(status===503) return 'Gemini is temporarily busy. Please try again in a little while.';
  return message;
}
function showReview() { byId('review-meal-name').value=draft.name; renderReviewItems(); updateReviewTotals(); openDialog(byId('review-dialog')); }
function renderReviewItems() {
  byId('review-items').innerHTML=draft.items.map((item,index)=>`<div class="review-row" data-index="${index}"><input aria-label="Food name" data-field="name" value="${escapeHTML(item.name)}" /><input aria-label="Portion" data-field="portion" value="${escapeHTML(item.portion)}" placeholder="portion" /><input aria-label="Calories (kcal)" data-field="calories" class="hide-small" type="number" min="0" step="1" value="${rounded(item.calories)}" placeholder="kcal" /><input aria-label="Protein grams" data-field="protein_g" class="hide-small" type="number" min="0" step="0.1" value="${number(item.protein_g)}" placeholder="P" /><input aria-label="Carbs grams" data-field="carbs_g" type="number" min="0" step="0.1" value="${number(item.carbs_g)}" placeholder="C" /><input aria-label="Fat grams" data-field="fat_g" type="number" min="0" step="0.1" value="${number(item.fat_g)}" placeholder="F" /><button class="item-remove" type="button" data-remove-item="${index}" aria-label="Remove item">×</button></div>`).join('');
}
function syncDraftFromInputs() {
  byId('review-items').querySelectorAll('.review-row').forEach(row=>{const index=Number(row.dataset.index);const item=draft.items[index];if(!item)return;row.querySelectorAll('[data-field]').forEach(input=>{const key=input.dataset.field;item[key]=['calories','protein_g','carbs_g','fat_g'].includes(key)?number(input.value):input.value;});});
  draft.name=byId('review-meal-name').value.trim()||'Meal';
}
function updateReviewTotals() { syncDraftFromInputs(); const totals=itemTotals(draft.items); byId('review-calories').textContent=rounded(totals.calories); byId('review-protein').textContent=rounded(totals.protein); byId('review-carbs').textContent=rounded(totals.carbs); byId('review-fat').textContent=rounded(totals.fat); }
function addMeal(meal) { meals.push({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random()),date:todayKey(),createdAt:Date.now(),...meal}); saveMeals(); render(); }
function saveScan() { syncDraftFromInputs(); if(!draft.items.length){toast('Add at least one food item first.');return;} addMeal({...draft,source:'scan'}); closeDialog(byId('review-dialog')); draft=null; clearPhoto(); byId('scan-note').value=''; toast('Meal added to your diary.'); }
function openManual() { byId('manual-name').value='';byId('manual-calories').value='0';byId('manual-protein').value='0';byId('manual-carbs').value='0';byId('manual-fat').value='0';byId('manual-type').value=byId('meal-type').value;openDialog(byId('manual-dialog')); }
function saveManual() { const name=byId('manual-name').value.trim(); if(!name){toast('Add a name for this meal.');byId('manual-name').focus();return;} addMeal({name,type:byId('manual-type').value,calories:number(byId('manual-calories').value),protein:number(byId('manual-protein').value),carbs:number(byId('manual-carbs').value),fat:number(byId('manual-fat').value),items:[],source:'manual'});closeDialog(byId('manual-dialog'));toast('Meal added to your diary.'); }
function exportDiary() { const data={format:'mealnotes-v1',exportedAt:new Date().toISOString(),meals}; const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}); const url=URL.createObjectURL(blob); const a=document.createElement('a');a.href=url;a.download=`meal-notes-${todayKey()}.json`;a.click();URL.revokeObjectURL(url);toast('Diary backup downloaded.'); }
function openSettings() { byId('api-key-input').value=localStorage.getItem(STORAGE.key)||'';byId('model-input').value=localStorage.getItem(STORAGE.model)||DEFAULT_MODEL;byId('calorie-goal').value=localStorage.getItem(STORAGE.goal)||'';openDialog(byId('settings-dialog')); }
function saveSettings() { const goal=byId('calorie-goal').value.trim();localStorage.setItem(STORAGE.key,byId('api-key-input').value.trim());localStorage.setItem(STORAGE.model,byId('model-input').value.trim()||DEFAULT_MODEL);if(goal&&number(goal))localStorage.setItem(STORAGE.goal,String(number(goal)));else localStorage.removeItem(STORAGE.goal);closeDialog(byId('settings-dialog'));render();toast('Settings saved on this device.'); }

byId('photo-input').addEventListener('change',event=>setPhoto(event.target.files?.[0]));
byId('choose-photo').addEventListener('click',event=>{event.stopPropagation();byId('photo-input').click();});
byId('drop-zone').addEventListener('click',event=>{if(event.target.closest('button'))return;byId('photo-input').click();});
byId('drop-zone').addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();byId('photo-input').click();}});
byId('drop-zone').addEventListener('dragover',event=>{event.preventDefault();byId('drop-zone').classList.add('drag-over');});
byId('drop-zone').addEventListener('dragleave',()=>byId('drop-zone').classList.remove('drag-over'));
byId('drop-zone').addEventListener('drop',event=>{event.preventDefault();byId('drop-zone').classList.remove('drag-over');setPhoto(event.dataTransfer.files?.[0]);});
byId('remove-photo').addEventListener('click',event=>{event.stopPropagation();clearPhoto();});
byId('scan-button').addEventListener('click',scanMeal);
byId('review-items').addEventListener('input',updateReviewTotals);
byId('review-items').addEventListener('click',event=>{const button=event.target.closest('[data-remove-item]');if(!button)return;syncDraftFromInputs();draft.items.splice(Number(button.dataset.removeItem),1);renderReviewItems();updateReviewTotals();});
byId('add-review-item').addEventListener('click',()=>{syncDraftFromInputs();draft.items.push({name:'New food',portion:'1 serving',calories:0,protein_g:0,carbs_g:0,fat_g:0});renderReviewItems();updateReviewTotals();});
byId('save-scan').addEventListener('click',saveScan);
byId('review-cancel').addEventListener('click',()=>closeDialog(byId('review-dialog')));
byId('manual-open').addEventListener('click',openManual);
byId('manual-save').addEventListener('click',saveManual);
byId('manual-cancel').addEventListener('click',()=>closeDialog(byId('manual-dialog')));
byId('diary-list').addEventListener('click',event=>{const button=event.target.closest('[data-delete]');if(!button)return;meals=meals.filter(meal=>meal.id!==button.dataset.delete);saveMeals();render();toast('Meal removed.');});
byId('clear-day').addEventListener('click',()=>{if(!confirm("Clear today's meal log? This can't be undone."))return;meals=meals.filter(meal=>meal.date!==todayKey());saveMeals();render();toast("Today's log cleared.");});
byId('settings-open').addEventListener('click',openSettings);
byId('settings-save').addEventListener('click',saveSettings);
byId('settings-cancel').addEventListener('click',()=>closeDialog(byId('settings-dialog')));
byId('key-visibility').addEventListener('click',()=>{const input=byId('api-key-input');const show=input.type==='password';input.type=show?'text':'password';byId('key-visibility').textContent=show?'Hide':'Show';});
byId('forget-key').addEventListener('click',()=>{localStorage.removeItem(STORAGE.key);byId('api-key-input').value='';toast('Saved key removed.');});
byId('export-button').addEventListener('click',exportDiary);
byId('import-button').addEventListener('click',()=>byId('import-input').click());
byId('privacy-open').addEventListener('click',()=>openDialog(byId('privacy-dialog')));
byId('privacy-close').addEventListener('click',()=>closeDialog(byId('privacy-dialog')));
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPromptEvent=event;byId('install-button').hidden=false;});
window.addEventListener('appinstalled',()=>{installPromptEvent=null;byId('install-button').hidden=true;toast('Meal Notes installed.');});
byId('install-button').addEventListener('click',async()=>{
  if(installPromptEvent){installPromptEvent.prompt();await installPromptEvent.userChoice;installPromptEvent=null;return;}
  const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
  toast(isIOS?'In Safari, tap Share, then “Add to Home Screen”.':'Open your browser menu and choose “Install app” or “Add to Home screen”.');
});
byId('import-input').addEventListener('change',async event=>{const file=event.target.files?.[0];if(!file)return;try{const parsed=JSON.parse(await file.text());const imported=Array.isArray(parsed)?parsed:parsed.meals;if(!Array.isArray(imported))throw new Error('This file does not contain a Meal Notes diary.');const clean=imported.filter(meal=>meal&&typeof meal==='object'&&meal.date&&meal.name).map(meal=>({...meal,id:meal.id||String(Date.now()+Math.random())}));if(!clean.length)throw new Error('No meal entries were found in that file.');meals=[...meals,...clean];saveMeals();render();toast(`${clean.length} meals imported.`);}catch(error){toast(error.message||'Could not import that file.');}finally{event.target.value='';}});
for(const dialog of document.querySelectorAll('dialog')) dialog.addEventListener('click',event=>{if(event.target===dialog)closeDialog(dialog);});
if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')) {
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
render();
