if(location.protocol==='https:'&&location.hostname==='localhost')document.documentElement.classList.add('native-system-insets');

const STORE = {
  meals: 'mealnotes.meals.v1',
  key: 'mealnotes.geminiKey.v1',
  goal: 'mealnotes.calorieGoal.v1',
  dailyTargets: 'mealnotes.dailyTargets.v1',
  model: 'mealnotes.model.v1',
  profile: 'mealnotes.profile.v1',
  weights: 'mealnotes.weights.v1'
};
const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const MEAL_META = {
  Breakfast: { icon: '☼', subtitle: 'A fresh start to your day.' },
  Lunch: { icon: '◌', subtitle: 'A pause in the middle of your day.' },
  Snack: { icon: '✳', subtitle: 'The little things count, too.' },
  Dinner: { icon: '☾', subtitle: 'A moment to round out your day.' }
};
const FOOD_LIBRARY = [
  { name: 'Apple, raw', kcal: 52, protein: .3, carbs: 13.8, fat: .2, portion: 180 },
  { name: 'Avocado, raw', kcal: 160, protein: 2, carbs: 8.5, fat: 14.7, portion: 70 },
  { name: 'Banana, raw', kcal: 89, protein: 1.1, carbs: 22.8, fat: .3, portion: 120 },
  { name: 'Aloo gobi, home-style', kcal: 90, protein: 2.4, carbs: 12, fat: 3.6, portion: 180 },
  { name: 'Aloo paratha, home-style', aliases: ['aloo parantha','potato paratha'], kcal: 240, protein: 5.5, carbs: 36, fat: 8, portion: 150 },
  { name: 'Appam, plain', kcal: 150, protein: 3, carbs: 31, fat: 1.5, portion: 60 },
  { name: 'Besan chilla', kcal: 190, protein: 8, carbs: 22, fat: 8, portion: 100 },
  { name: 'Bhindi masala, home-style', kcal: 110, protein: 2.2, carbs: 11, fat: 6.5, portion: 160 },
  { name: 'Boiled egg', kcal: 155, protein: 12.6, carbs: 1.1, fat: 10.6, portion: 50 },
  { name: 'Butter chicken, home-style', kcal: 180, protein: 14, carbs: 8, fat: 11, portion: 180 },
  { name: 'Chicken breast, cooked', kcal: 165, protein: 31, carbs: 0, fat: 3.6, portion: 120 },
  { name: 'Chicken biryani, home-style', kcal: 180, protein: 10, carbs: 23, fat: 5, portion: 250 },
  { name: 'Chicken tikka', kcal: 165, protein: 25, carbs: 3, fat: 5, portion: 150 },
  { name: 'Chapati / roti', aliases: ['chapati','phulka','fulka','roti'], kcal: 297, protein: 9.8, carbs: 46, fat: 7.5, portion: 40 },
  { name: 'Chana masala / chole', aliases: ['chana','chole','chickpea curry'], kcal: 165, protein: 8.5, carbs: 24, fat: 4.2, portion: 180 },
  { name: 'Chole bhature', kcal: 270, protein: 8, carbs: 36, fat: 11, portion: 250 },
  { name: 'Cooked basmati rice', kcal: 130, protein: 2.7, carbs: 28.2, fat: .3, portion: 150 },
  { name: 'Cooked brown rice', kcal: 123, protein: 2.7, carbs: 25.6, fat: 1, portion: 150 },
  { name: 'Cooked lentils / dal', aliases: ['dal','daal','lentils'], kcal: 116, protein: 9, carbs: 20, fat: .4, portion: 180 },
  { name: 'Curd / dahi, plain', aliases: ['curd','dahi','plain yogurt'], kcal: 61, protein: 3.5, carbs: 4.7, fat: 3.3, portion: 150 },
  { name: 'Cucumber, raw', kcal: 15, protein: .7, carbs: 3.6, fat: .1, portion: 100 },
  { name: 'Dal makhani, home-style', kcal: 170, protein: 7, carbs: 16, fat: 9, portion: 180 },
  { name: 'Dhokla', kcal: 160, protein: 6, carbs: 25, fat: 3, portion: 100 },
  { name: 'Dosa, plain', aliases: ['dosai','dosha'], kcal: 168, protein: 4, carbs: 28, fat: 4, portion: 100 },
  { name: 'Idli sambar', kcal: 95, protein: 4, carbs: 18, fat: 1, portion: 200 },
  { name: 'Greek yogurt, plain', kcal: 73, protein: 10, carbs: 3.9, fat: 1.9, portion: 170 },
  { name: 'Gulab jamun', kcal: 330, protein: 5, carbs: 52, fat: 12, portion: 50 },
  { name: 'Idli', aliases: ['idly','iddly'], kcal: 58, protein: 2, carbs: 12, fat: .4, portion: 40 },
  { name: 'Jeera rice', kcal: 145, protein: 3, carbs: 27, fat: 3, portion: 180 },
  { name: 'Kadai paneer, home-style', kcal: 190, protein: 10, carbs: 8, fat: 13, portion: 180 },
  { name: 'Kheer, rice pudding', kcal: 145, protein: 4, carbs: 22, fat: 5, portion: 150 },
  { name: 'Khichdi, rice and dal', kcal: 120, protein: 4, carbs: 21, fat: 2.5, portion: 220 },
  { name: 'Lemon rice', kcal: 170, protein: 3, carbs: 29, fat: 5, portion: 180 },
  { name: 'Masala dosa', kcal: 190, protein: 4.5, carbs: 30, fat: 6, portion: 180 },
  { name: 'Medu vada', kcal: 250, protein: 7, carbs: 30, fat: 11, portion: 60 },
  { name: 'Methi thepla', kcal: 270, protein: 7, carbs: 42, fat: 8, portion: 50 },
  { name: 'Mixed vegetable curry, home-style', kcal: 110, protein: 2.5, carbs: 11, fat: 6, portion: 180 },
  { name: 'Mutter paneer, home-style', kcal: 155, protein: 8, carbs: 10, fat: 9, portion: 180 },
  { name: 'Naan, plain', kcal: 290, protein: 8.5, carbs: 48, fat: 6.5, portion: 90 },
  { name: 'Milk, 2%', kcal: 50, protein: 3.3, carbs: 4.8, fat: 2, portion: 200 },
  { name: 'Oats, dry', kcal: 389, protein: 16.9, carbs: 66.3, fat: 6.9, portion: 40 },
  { name: 'Orange, raw', kcal: 47, protein: .9, carbs: 11.8, fat: .1, portion: 130 },
  { name: 'Palak paneer, home-style', kcal: 160, protein: 9, carbs: 7, fat: 11, portion: 180 },
  { name: 'Paneer bhurji, home-style', kcal: 180, protein: 12, carbs: 6, fat: 12, portion: 160 },
  { name: 'Paneer', kcal: 265, protein: 18.3, carbs: 1.2, fat: 20.8, portion: 80 },
  { name: 'Peanut butter', kcal: 588, protein: 25, carbs: 20, fat: 50, portion: 16 },
  { name: 'Pav bhaji', kcal: 135, protein: 3, carbs: 21, fat: 4, portion: 250 },
  { name: 'Poha / pohe, cooked', aliases: ['poha','pohe','aval','flattened rice'], kcal: 160, protein: 3.5, carbs: 27, fat: 4, portion: 180 },
  { name: 'Pongal, ven pongal', kcal: 150, protein: 4, carbs: 23, fat: 5, portion: 220 },
  { name: 'Puri, fried', kcal: 300, protein: 6, carbs: 45, fat: 10, portion: 35 },
  { name: 'Rajma masala', aliases: ['rajma','kidney bean curry'], kcal: 140, protein: 7.5, carbs: 23, fat: 2, portion: 180 },
  { name: 'Rasam', kcal: 35, protein: 1.5, carbs: 5, fat: 1, portion: 180 },
  { name: 'Potato, boiled', kcal: 87, protein: 1.9, carbs: 20.1, fat: .1, portion: 150 },
  { name: 'Sambar', aliases: ['sambhar'], kcal: 60, protein: 3.2, carbs: 8, fat: 1.5, portion: 180 },
  { name: 'Samosa, potato, fried', kcal: 260, protein: 5, carbs: 31, fat: 13, portion: 90 },
  { name: 'Salmon, cooked', kcal: 206, protein: 22.1, carbs: 0, fat: 12.4, portion: 120 },
  { name: 'Spinach, cooked', kcal: 23, protein: 3, carbs: 3.8, fat: .3, portion: 100 },
  { name: 'Tandoori roti', kcal: 270, protein: 8, carbs: 50, fat: 3, portion: 50 },
  { name: 'Tofu, firm', kcal: 144, protein: 17.3, carbs: 2.8, fat: 8.7, portion: 100 },
  { name: 'Upma, vegetable', aliases: ['uppittu'], kcal: 140, protein: 4, carbs: 22, fat: 4, portion: 200 },
  { name: 'Uttapam, plain', kcal: 160, protein: 4.5, carbs: 29, fat: 3, portion: 150 },
  { name: 'Vada pav', kcal: 300, protein: 7, carbs: 42, fat: 12, portion: 170 },
  { name: 'Vegetable biryani, home-style', kcal: 150, protein: 3.5, carbs: 26, fat: 3.5, portion: 250 },
  { name: 'Vegetable pulao', kcal: 150, protein: 3.5, carbs: 27, fat: 4, portion: 220 },
  { name: 'White bread', kcal: 266, protein: 8.9, carbs: 49, fat: 3.2, portion: 30 },
  { name: 'Whole wheat bread', kcal: 247, protein: 13, carbs: 41, fat: 4.2, portion: 32 }
];
const $ = (selector) => document.querySelector(selector);
const byId = (id) => document.getElementById(id);
const todayKey = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
const readJson = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; } };
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const num = (value) => { const parsed = Number(value); return Number.isFinite(parsed) && parsed > 0 ? parsed : 0; };
const round = (value) => Math.round(num(value));
let meals = readJson(STORE.meals, []);
if (!Array.isArray(meals)) meals = [];
let weights = readJson(STORE.weights, []);
if (!Array.isArray(weights)) weights = [];
let activeTab = 'today';
let activeMeal = 'Breakfast';
let selectedPhoto = null;
let photoPreviewUrl = null;
let scanDraft = null;
let selectedFood = null;
let onlineProducts = [];
let barcodeStream = null;
let barcodeScanTimer = null;
let toastTimer = null;
let installPromptEvent = null;

function toast(message) {
  const node = byId('toast'); node.textContent = message; node.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => node.classList.remove('show'), 3000);
}
function persistMeals() { localStorage.setItem(STORE.meals, JSON.stringify(meals)); }
function mealEntries(type, date = todayKey()) { return meals.filter(entry => entry.date === date && entry.type === type).sort((a,b) => b.createdAt - a.createdAt); }
function entryTotals(entry) {
  if (Array.isArray(entry.items) && entry.items.length) return entry.items.reduce((total,item) => ({ calories: total.calories+num(item.calories), protein: total.protein+num(item.protein_g ?? item.protein), carbs: total.carbs+num(item.carbs_g ?? item.carbs), fat: total.fat+num(item.fat_g ?? item.fat) }), {calories:0,protein:0,carbs:0,fat:0});
  return { calories:num(entry.calories), protein:num(entry.protein), carbs:num(entry.carbs), fat:num(entry.fat) };
}
function totalsFor(entries) { return entries.reduce((total,entry) => { const item = entryTotals(entry); return {calories:total.calories+item.calories,protein:total.protein+item.protein,carbs:total.carbs+item.carbs,fat:total.fat+item.fat}; }, {calories:0,protein:0,carbs:0,fat:0}); }
function formatToday() { return new Intl.DateTimeFormat(undefined,{weekday:'short',month:'long',day:'numeric'}).format(new Date()); }
function addEntry(entry) {
  meals.push({id:crypto.randomUUID ? crypto.randomUUID() : String(Date.now()+Math.random()),date:todayKey(),createdAt:Date.now(),...entry});
  persistMeals(); renderAll();
}
function setTab(tab) {
  activeTab = tab;
  if (MEAL_META[tab]) activeMeal = tab;
  document.querySelectorAll('.nav-tab').forEach(button => button.classList.toggle('active',button.dataset.tab===tab));
  document.querySelectorAll('.view').forEach(view => view.classList.toggle('active',view.dataset.view===(MEAL_META[tab]?'meal':tab)));
  if (MEAL_META[tab]) renderMealView();
  if (tab==='progress') renderProgress();
}
function renderOverview() {
  const allToday = meals.filter(entry => entry.date === todayKey());
  const totals = totalsFor(allToday);
  byId('today-date').textContent = formatToday();
  byId('today-label').textContent = `${new Intl.DateTimeFormat(undefined,{month:'long',year:'numeric'}).format(new Date()).toUpperCase()} · YOUR JOURNAL`;
  byId('total-calories').textContent = round(totals.calories).toLocaleString();
  byId('total-protein').textContent = round(totals.protein).toLocaleString();
  byId('total-carbs').textContent = round(totals.carbs).toLocaleString();
  byId('total-fat').textContent = round(totals.fat).toLocaleString();
  const dailyTargets=readJson(STORE.dailyTargets,{});
  const goal = num(localStorage.getItem(STORE.goal))||num(dailyTargets.calories);
  byId('calorie-target-display').hidden=!goal;
  byId('calorie-target').textContent=goal?round(goal).toLocaleString():'—';
  byId('calorie-goal-label').textContent = goal ? `${Math.min(100,Math.round(totals.calories/goal*100))}% of calorie target` : 'Set calorie & macro targets in calculator';
  byId('calorie-progress').style.width = goal ? `${Math.min(100,totals.calories/goal*100)}%` : '0%';
  byId('protein-target').textContent=num(dailyTargets.protein)?round(dailyTargets.protein).toLocaleString():'—';
  byId('carbs-target').textContent=num(dailyTargets.carbs)?round(dailyTargets.carbs).toLocaleString():'—';
  byId('fat-target').textContent=num(dailyTargets.fat)?round(dailyTargets.fat).toLocaleString():'—';
  byId('open-calculator').innerHTML=`${dailyTargets.plan?'Update':'Set'} calorie & macro targets <span>↗</span>`;
  byId('meal-count').textContent = `${allToday.length} ${allToday.length===1?'entry':'entries'} logged`;
  byId('meal-overview-list').innerHTML = Object.keys(MEAL_META).map(type => {
    const entries = mealEntries(type); const mealTotals = totalsFor(entries);
    const itemCount = entries.length;
    const meta = itemCount ? `${itemCount} ${itemCount===1?'entry':'entries'} · P ${round(mealTotals.protein)}g · C ${round(mealTotals.carbs)}g · F ${round(mealTotals.fat)}g` : 'No foods added yet';
    const slug = type.toLowerCase();
    return `<div class="overview-meal-row"><div class="meal-icon ${slug}">${MEAL_META[type].icon}</div><div class="overview-meal-main"><span class="overview-meal-name">${type==='Snack'?'Snacks':type}</span><span class="overview-meal-meta">${escapeHTML(meta)}</span></div><div class="overview-meal-kcal">${round(mealTotals.calories)}<small>kcal</small></div><button class="row-arrow" type="button" data-open-meal="${type}" aria-label="Open ${type}">›</button></div>`;
  }).join('');
  Object.keys(MEAL_META).forEach(type => { const node = document.querySelector(`[data-count="${type}"]`); if(node) node.textContent=mealEntries(type).length; });
}
function renderMealView() {
  const type = activeMeal; const entries = mealEntries(type); const totals = totalsFor(entries);
  byId('meal-date-label').textContent = formatToday().toUpperCase() + ' · TODAY’S FOOD LOG';
  byId('meal-page-title').textContent = type==='Snack'?'Snacks':type;
  byId('meal-page-subtitle').textContent = MEAL_META[type].subtitle;
  byId('entry-meal-label').textContent = (type==='Snack'?'SNACKS':type.toUpperCase());
  byId('meal-calories').textContent = round(totals.calories).toLocaleString();
  byId('meal-protein').textContent = round(totals.protein);
  byId('meal-carbs').textContent = round(totals.carbs);
  byId('meal-fat').textContent = round(totals.fat);
  byId('meal-log-heading').textContent = `${type==='Snack'?'Snacks':type} log`;
  byId('meal-entry-count').textContent = `${entries.length} ${entries.length===1?'entry':'entries'}`;
  byId('clear-meal').hidden = entries.length===0;
  byId('meal-empty').hidden = entries.length>0;
  byId('meal-entry-list').hidden = entries.length===0;
  byId('meal-entry-list').innerHTML = entries.map(entry => {
    const t=entryTotals(entry); const detail=Array.isArray(entry.items)&&entry.items.length ? entry.items.map(item=>item.name).join(' · ') : (entry.portion||'Manually added');
    const time=new Date(entry.createdAt).toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'});
    const entryIcon=entry.source==='scan'?'✦':entry.source==='ai-text'?'✎':'◦';
    return `<article class="food-entry"><div class="food-entry-icon">${entryIcon}</div><div class="food-entry-main"><strong>${escapeHTML(entry.name||'Food')}</strong><small>${escapeHTML(detail)} · ${time}</small></div><div class="food-entry-nutrition"><strong>${round(t.calories)} kcal</strong><small>P ${round(t.protein)} · C ${round(t.carbs)} · F ${round(t.fat)}g</small></div><button class="delete-entry" type="button" data-delete-entry="${escapeHTML(entry.id)}" aria-label="Delete ${escapeHTML(entry.name||'entry')}">×</button></article>`;
  }).join('');
}
function renderAll() { renderOverview(); if(MEAL_META[activeTab]) renderMealView(); if(activeTab==='progress')renderProgress(); }
function renderProgress() {
  const dates=[];
  for(let offset=-6;offset<=0;offset++){const date=new Date();date.setHours(12,0,0,0);date.setDate(date.getDate()+offset);dates.push(date);}
  const days=dates.map(date=>{const key=todayKey(date),entries=meals.filter(entry=>entry.date===key);return {date,key,entries,totals:totalsFor(entries)};});
  const tracked=days.filter(day=>day.entries.length>0),weekTotals=totalsFor(days.flatMap(day=>day.entries));
  const average=key=>tracked.length?Math.round(weekTotals[key]/tracked.length):0;
  byId('week-calories-total').textContent=round(weekTotals.calories).toLocaleString();
  byId('week-tracked-days').textContent=`${tracked.length} of 7 days logged`;
  byId('week-average-calories').textContent=average('calories').toLocaleString();
  byId('week-average-protein').textContent=average('protein').toLocaleString();
  byId('week-average-carbs').textContent=average('carbs').toLocaleString();
  byId('week-average-fat').textContent=average('fat').toLocaleString();
  const maxCalories=Math.max(1000,...days.map(day=>day.totals.calories));
  byId('week-chart').innerHTML=days.map(day=>{
    const label=new Intl.DateTimeFormat(undefined,{weekday:'short'}).format(day.date);
    const height=day.totals.calories?Math.max(4,Math.round(day.totals.calories/maxCalories*100)):0;
    return `<div class="week-chart-day ${day.key===todayKey()?'today':''}"><span class="week-chart-value">${day.totals.calories?round(day.totals.calories):'—'}</span><div class="week-chart-track"><i style="height:${height}%"></i></div><span class="week-chart-label">${label}</span></div>`;
  }).join('');
  byId('week-detail-list').innerHTML=days.slice().reverse().map(day=>{
    const dateLabel=new Intl.DateTimeFormat(undefined,{weekday:'short',month:'short',day:'numeric'}).format(day.date);
    const metric=(label,value,unit='g')=>`<span class="week-detail-metric">${label}<b>${round(value)}${unit}</b></span>`;
    const mealTypes=['Breakfast','Lunch','Snack','Dinner'];
    const mealBreakdown=mealTypes.map(type=>`<span>${type==='Snack'?'Snack':type[0]} <b>${round(totalsFor(day.entries.filter(entry=>entry.type===type)).calories)}</b></span>`).join('');
    const foodCount=day.entries.reduce((count,entry)=>count+(Array.isArray(entry.items)&&entry.items.length?entry.items.length:1),0);
    const foodGroups=mealTypes.map(type=>{
      const entries=day.entries.filter(entry=>entry.type===type);
      const foods=entries.flatMap(entry=>Array.isArray(entry.items)&&entry.items.length?entry.items.map(item=>({name:item.name,portion:item.portion,nutrition:{calories:item.calories,protein:item.protein_g??item.protein,carbs:item.carbs_g??item.carbs,fat:item.fat_g??item.fat}})):[{name:entry.name||'Food',portion:entry.portion,nutrition:entryTotals(entry)}]);
      const rows=foods.map(food=>`<li class="week-food-entry"><span><strong>${escapeHTML(food.name||'Food')}</strong>${food.portion?`<small>${escapeHTML(food.portion)}</small>`:''}</span><small>${round(num(food.nutrition.calories))} kcal · P ${round(num(food.nutrition.protein))} · C ${round(num(food.nutrition.carbs))} · F ${round(num(food.nutrition.fat))} g</small></li>`).join('');
      return `<section class="week-food-group"><h3>${type==='Snack'?'Snacks':type}</h3>${rows?`<ul>${rows}</ul>`:'<p>No foods logged</p>'}</section>`;
    }).join('');
    const foodLog=`<details class="week-meal-details"><summary>View meal log · ${foodCount} ${foodCount===1?'food':'foods'}</summary><div class="week-food-groups">${foodGroups}</div></details>`;
    return `<div class="week-detail-row"><div class="week-detail-day"><strong>${dateLabel}${day.key===todayKey()?' · Today':''}</strong><small>${day.entries.length?`${day.entries.length} food ${day.entries.length===1?'entry':'entries'}`:'No meals logged'}</small></div>${metric('kcal',day.totals.calories,'')}${metric('Protein',day.totals.protein)}${metric('Carbs',day.totals.carbs)}${metric('Fat',day.totals.fat)}<div class="week-meal-line">${mealBreakdown}</div>${foodLog}</div>`;
  }).join('');
  renderWeightProgress();
}
function renderWeightProgress() {
  const sorted=weights.slice().filter(item=>item.date&&num(item.weight)).sort((a,b)=>a.date.localeCompare(b.date)||(a.createdAt||0)-(b.createdAt||0));
  byId('weight-date').value=byId('weight-date').value||todayKey();
  const currentDate=byId('weight-date').value;
  const current=sorted.find(item=>item.date===currentDate);
  if(current){byId('weight-value').value=current.weight;byId('weight-note').value=current.note||'';}
  else if(!byId('weight-value').dataset.edited){byId('weight-value').value='';byId('weight-note').value='';}
  const latest=sorted[sorted.length-1];
  byId('latest-weight').textContent=latest?`${Number(latest.weight).toFixed(1)} kg`:'—';
  const cutoffDate=new Date();cutoffDate.setHours(12,0,0,0);cutoffDate.setDate(cutoffDate.getDate()-6);const cutoff=todayKey(cutoffDate);
  const recent=sorted.filter(item=>item.date>=cutoff);
  if(recent.length>1){const delta=Number(recent[recent.length-1].weight)-Number(recent[0].weight);const sign=delta>0?'+':'';byId('weight-change').textContent=`${sign}${delta.toFixed(1)} kg over 7 days`;}else byId('weight-change').textContent=latest?'Keep logging to see a trend':'Log a check-in to begin';
  const points=sorted.slice(-7);
  byId('weight-empty').hidden=points.length>0;
  byId('weight-chart').innerHTML=points.length>1?makeWeightChart(points):'';
  byId('weight-history').innerHTML=sorted.slice().reverse().map(item=>{
    const dateLabel=new Intl.DateTimeFormat(undefined,{weekday:'short',month:'short',day:'numeric'}).format(new Date(`${item.date}T12:00:00`));
    const prev=sorted.filter(other=>other.date<item.date).slice(-1)[0];
    const delta=prev?Number(item.weight)-Number(prev.weight):null;
    const change=delta===null?'':` · ${delta>0?'+':''}${delta.toFixed(1)} kg`;
    return `<div class="weight-entry"><div class="weight-entry-main"><strong>${dateLabel}${change}</strong><small>${escapeHTML(item.note||'')}</small></div><span class="weight-entry-value">${Number(item.weight).toFixed(1)} kg</span><button class="weight-delete" type="button" data-delete-weight="${escapeHTML(item.id)}" aria-label="Delete weight for ${dateLabel}">×</button></div>`;
  }).join('');
}
function makeWeightChart(points) {
  const width=560,height=120,left=28,right=24,top=18,bottom=22;
  const values=points.map(item=>Number(item.weight)),min=Math.min(...values)-.5,max=Math.max(...values)+.5,range=max-min||1;
  const coords=points.map((item,index)=>({x:left+(width-left-right)*(points.length===1?.5:index/(points.length-1)),y:top+(height-top-bottom)*(1-(Number(item.weight)-min)/range),item}));
  const lines=[.25,.5,.75].map(portion=>`<line class="weight-gridline" x1="${left}" y1="${top+(height-top-bottom)*portion}" x2="${width-right}" y2="${top+(height-top-bottom)*portion}"/>`).join('');
  const polyline=coords.map(point=>`${point.x},${point.y}`).join(' ');
  const dots=coords.map(point=>`<circle class="weight-point" cx="${point.x}" cy="${point.y}" r="4"><title>${Number(point.item.weight).toFixed(1)} kg</title></circle><text class="weight-value-label" x="${point.x}" y="${point.y-8}" text-anchor="middle">${Number(point.item.weight).toFixed(1)}</text><text class="weight-date-label" x="${point.x}" y="${height-4}" text-anchor="middle">${escapeHTML(point.item.date.slice(5))}</text>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Recent body weight trend">${lines}<polyline class="weight-line" points="${polyline}"/>${dots}</svg>`;
}

// Food search uses editable reference values per 100 g; custom foods can use a label's serving values.
function renderFoodResults(query='') {
  const normalized=query.trim().toLowerCase();
  const matches=FOOD_LIBRARY.filter(food=>food.name.toLowerCase().includes(normalized)||(food.aliases||[]).some(alias=>alias.toLowerCase().includes(normalized))).slice(0,8);
  const results=byId('food-results');
  results.innerHTML=matches.length?matches.map((food,index)=>`<button class="food-option" type="button" data-food-index="${FOOD_LIBRARY.indexOf(food)}"><span>${escapeHTML(food.name)}</span><span>${food.kcal} kcal / 100g</span></button>`).join(''):`<div class="food-empty">No match in the quick list. Add the values from your label below.</div>`;
}
function selectFood(food) {
  selectedFood={...food,grams:food.portion||100,calories:0,protein:0,carbs:0,fat:0};
  updateSelectedFoodPanel();
  byId('selected-food-panel').hidden=false;
}
function updateSelectedFoodPanel() {
  if(!selectedFood) return;
  selectedFood.fatPer100=selectedFood.fatPer100??selectedFood.fat;
  const grams=num(selectedFood.grams)||100;
  selectedFood.grams=grams;
  selectedFood.calories=selectedFood.kcal*grams/100;
  selectedFood.protein=selectedFood.proteinPer100*grams/100;
  selectedFood.carbs=selectedFood.carbsPer100*grams/100;
  selectedFood.fat=selectedFood.fatPer100*grams/100;
  byId('selected-food-panel').innerHTML=`<div class="selected-food-head"><strong>${escapeHTML(selectedFood.name)}</strong><button type="button" id="selected-food-close" aria-label="Close">×</button></div><div class="portion-row"><label class="input-label" for="selected-grams">Amount <span>grams</span><input id="selected-grams" class="form-control" type="number" min="1" max="3000" value="${Math.round(selectedFood.grams)}" inputmode="decimal" /></label><label class="input-label" for="selected-portion">Serving note<input id="selected-portion" class="form-control" maxlength="40" value="${escapeHTML(`${Math.round(selectedFood.grams)} g`)}" /></label></div><div class="nutrition-edit-grid"><label class="input-label">Calories<input class="form-control" data-selected-value="calories" type="number" min="0" step="1" value="${round(selectedFood.calories)}" inputmode="decimal" /></label><label class="input-label">Protein g<input class="form-control" data-selected-value="protein" type="number" min="0" step="0.1" value="${selectedFood.protein.toFixed(1)}" inputmode="decimal" /></label><label class="input-label">Carbs g<input class="form-control" data-selected-value="carbs" type="number" min="0" step="0.1" value="${selectedFood.carbs.toFixed(1)}" inputmode="decimal" /></label><label class="input-label">Fat g<input class="form-control" data-selected-value="fat" type="number" min="0" step="0.1" value="${selectedFood.fat.toFixed(1)}" inputmode="decimal" /></label></div><div class="selected-food-footer"><small>${escapeHTML(selectedFood.source||'Reference values vary by recipe and brand.')}</small><button class="primary-button" type="button" id="add-selected-food">Add to ${selectedFood.mealLabel||activeMeal}</button></div>`;
  byId('selected-food-panel').hidden=false;
  byId('selected-grams').addEventListener('input',recalculateSelectedFood);
  byId('selected-portion').addEventListener('input',event=>{selectedFood.portionNote=event.target.value;});
  byId('selected-food-panel').querySelectorAll('[data-selected-value]').forEach(input=>input.addEventListener('input',()=>{selectedFood[input.dataset.selectedValue]=num(input.value);}));
  byId('selected-food-close').addEventListener('click',()=>{selectedFood=null;byId('selected-food-panel').hidden=true;});
  byId('add-selected-food').addEventListener('click',()=>{
    const name=selectedFood.name,portion=byId('selected-portion').value.trim()||`${Math.round(selectedFood.grams)} g`;
    addEntry({type:activeMeal,name,portion,calories:num(selectedFood.calories),protein:num(selectedFood.protein),carbs:num(selectedFood.carbs),fat:num(selectedFood.fat),items:[],source:'manual'});
    selectedFood=null;byId('selected-food-panel').hidden=true;byId('food-search').value='';renderFoodResults('');toast('Food added to your meal.');
  });
}
function recalculateSelectedFood() {
  if(!selectedFood)return;
  const grams=num(byId('selected-grams').value);
  selectedFood.grams=grams;
  selectedFood.calories=selectedFood.kcal*grams/100;
  selectedFood.protein=selectedFood.proteinPer100*grams/100;
  selectedFood.carbs=selectedFood.carbsPer100*grams/100;
  selectedFood.fat=selectedFood.fatPer100*grams/100;
  byId('selected-food-panel').querySelector('[data-selected-value="calories"]').value=round(selectedFood.calories);
  byId('selected-food-panel').querySelector('[data-selected-value="protein"]').value=selectedFood.protein.toFixed(1);
  byId('selected-food-panel').querySelector('[data-selected-value="carbs"]').value=selectedFood.carbs.toFixed(1);
  byId('selected-food-panel').querySelector('[data-selected-value="fat"]').value=selectedFood.fat.toFixed(1);
}

function openFoodProduct(product) {
  const n=product.nutriments||{};
  const energy=n['energy-kcal_100g']??(n['energy_100g']?n['energy_100g']/4.184:0);
  const food={name:[product.product_name||product.generic_name||'Packaged food',product.brands].filter(Boolean).join(' · '),kcal:num(energy),protein:num(n.proteins_100g),carbs:num(n.carbohydrates_100g),fat:num(n.fat_100g),portion:100,source:'Open Food Facts'};
  if(!food.kcal&&!food.protein&&!food.carbs&&!food.fat){toast('This product has no nutrition values in the database. Try scanning its label.');return;}
  selectFood({...food,proteinPer100:food.protein,carbsPer100:food.carbs,fatPer100:food.fat});
  byId('selected-food-panel').scrollIntoView({behavior:'smooth',block:'nearest'});
}
function productButton(product,index) {
  const n=product.nutriments||{},kcal=n['energy-kcal_100g']??0;
  return `<button class="food-option" type="button" data-online-food-index="${index}"><span>${escapeHTML([product.product_name||product.generic_name||'Unnamed product',product.brands].filter(Boolean).join(' · '))}</span><span>${round(kcal)} kcal/100g</span></button>`;
}
async function searchOnlineFoods() {
  const query=byId('food-search').value.trim(),status=byId('online-food-status'),results=byId('online-food-results'),button=byId('online-food-search');
  if(query.length<3){status.textContent='Type at least 3 letters first.';return;}
  button.disabled=true;status.textContent='Searching Open Food Facts…';results.innerHTML='';onlineProducts=[];
  try {
    const params=new URLSearchParams({search_terms:query,search_simple:'1',action:'process',json:'1',page_size:'8',fields:'code,product_name,generic_name,brands,serving_size,nutrition_data_per,nutriments'});
    const response=await fetch(`https://world.openfoodfacts.org/cgi/search.pl?${params}`);
    if(!response.ok)throw new Error(`Database returned ${response.status}.`);
    const data=await response.json();onlineProducts=(data.products||[]).filter(p=>p.product_name&&p.nutriments);
    results.innerHTML=onlineProducts.length?onlineProducts.map(productButton).join(''):'<div class="food-empty">No product match found. Try the barcode, package label photo, or a close match from the list above.</div>';
    status.textContent=`${onlineProducts.length} result${onlineProducts.length===1?'':'s'} · verify values against the package.`;
  } catch(error){status.textContent=`Online search unavailable: ${error.message} Try again later or use the built-in food list.`;}
  finally{button.disabled=false;}
}
function usdaNutrient(food,id,name) {
  const item=(food.foodNutrients||[]).find(n=>Number(n.nutrientId)===id||String(n.nutrientName||'').toLowerCase()===name);
  return num(item?.value);
}
async function searchUsdaFoods() {
  const query=byId('food-search').value.trim(),status=byId('online-food-status'),results=byId('online-food-results'),button=byId('usda-food-search');
  if(query.length<2){status.textContent='Type at least 2 letters first.';return;}
  button.disabled=true;status.textContent='Searching USDA FoodData Central…';results.innerHTML='';
  try {
    const params=new URLSearchParams({query,pageSize:'8',api_key:'DEMO_KEY'});
    const response=await fetch(`https://api.nal.usda.gov/fdc/v1/foods/search?${params}`);
    if(!response.ok)throw new Error(response.status===429?'USDA demo search limit reached. Try later.':`USDA returned ${response.status}.`);
    const data=await response.json(),foods=(data.foods||[]).filter(f=>f.description);
    window.usdaFoods=foods;
    results.innerHTML=foods.length?foods.map((food,index)=>`<button class="food-option" type="button" data-usda-food-index="${index}"><span>${escapeHTML(food.description)}</span><span>${round(usdaNutrient(food,1008,'energy'))} kcal/100g</span></button>`).join(''):'<div class="food-empty">No USDA match. Try a shorter name or the packaged food database.</div>';
    status.textContent=`${foods.length} result${foods.length===1?'':'s'} · USDA data; edit to match your food.`;
  } catch(error){status.textContent=`${error.message} You can still use the built-in foods.`;}
  finally{button.disabled=false;}
}
function selectUsdaFood(food) {
  const kcal=usdaNutrient(food,1008,'energy'),protein=usdaNutrient(food,1003,'protein'),carbs=usdaNutrient(food,1005,'carbohydrate, by difference'),fat=usdaNutrient(food,1004,'total lipid (fat)');
  selectFood({name:food.description,kcal,protein,carbs,fat,proteinPer100:protein,carbsPer100:carbs,fatPer100:fat,portion:100,source:'USDA FoodData Central · values per 100 g'});
}
async function lookupBarcode(raw=byId('barcode-input').value) {
  const code=String(raw||'').replace(/\D/g,'');
  if(code.length<8){byId('online-food-status').textContent='Enter a valid barcode with at least 8 digits.';return;}
  byId('barcode-input').value=code;byId('online-food-status').textContent='Looking up barcode…';
  try {
    const fields='code,product_name,generic_name,brands,serving_size,nutrition_data_per,nutriments';
    const response=await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=${encodeURIComponent(fields)}`);
    if(!response.ok)throw new Error(`Database returned ${response.status}.`);
    const data=await response.json();if(data.status!==1||!data.product)throw new Error('No matching product was found.');
    byId('online-food-status').textContent='Product found · review the editable nutrition values.';openFoodProduct(data.product);
  } catch(error){byId('online-food-status').textContent=`${error.message} Try the label photo or enter a close match and edit its values.`;}
}
async function startBarcodeCamera() {
  const panel=byId('barcode-camera-panel'),video=byId('barcode-video'),status=byId('barcode-camera-status');
  if(!('BarcodeDetector' in window)){status.textContent='Automatic barcode scanning is not supported in this browser. Type the barcode number above.';panel.hidden=false;return;}
  try {
    barcodeStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});video.srcObject=barcodeStream;await video.play();panel.hidden=false;
    const detector=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e']});status.textContent='Point the camera at the product barcode.';
    const scan=async()=>{if(!barcodeStream)return;try{const codes=await detector.detect(video);if(codes.length){status.textContent='Barcode found. Looking up product…';byId('barcode-input').value=codes[0].rawValue;stopBarcodeCamera();await lookupBarcode(codes[0].rawValue);return;}}catch{} barcodeScanTimer=setTimeout(scan,300);};scan();
  } catch(error){panel.hidden=false;status.textContent=error.name==='NotAllowedError'?'Allow camera access to scan, or type the barcode number above.':'Could not start the camera. Type the barcode number above.';}
}
function stopBarcodeCamera(){if(barcodeScanTimer)clearTimeout(barcodeScanTimer);barcodeScanTimer=null;if(barcodeStream)barcodeStream.getTracks().forEach(track=>track.stop());barcodeStream=null;const video=byId('barcode-video');if(video)video.srcObject=null;}
async function scanNutritionLabel(file) {
  const key=localStorage.getItem(STORE.key)||'',status=byId('label-scan-status'),button=byId('label-photo-choose');
  if(!file)return;
  if(!key.trim()){status.textContent='Add your Gemini API key in Settings to scan a label.';openDialog(byId('settings-dialog'));byId('label-photo-input').value='';return;}
  button.disabled=true;status.textContent='Reading nutrition label with Gemini…';
  try {
    const image=await prepareImage(file);
    const prompt='Read only the nutrition facts panel in this package photo. Extract the product name if visible, serving size, calories in kcal, protein grams, total carbohydrate grams, and total fat grams for ONE listed serving. If label says values are per 100 g, set servingSize to "100 g". Do not guess unreadable or absent values; use 0 and mention them in notes. Return only the requested JSON.';
    const schema={type:'OBJECT',properties:{name:{type:'STRING'},servingSize:{type:'STRING'},calories:{type:'NUMBER'},protein:{type:'NUMBER'},carbs:{type:'NUMBER'},fat:{type:'NUMBER'},notes:{type:'STRING'}},required:['name','servingSize','calories','protein','carbs','fat','notes']};
    const model=(localStorage.getItem(STORE.model)||DEFAULT_MODEL).trim()||DEFAULT_MODEL;
    const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key.trim()},body:JSON.stringify({contents:[{role:'user',parts:[{text:prompt},{inline_data:{mime_type:image.mimeType,data:image.data}}]}],generationConfig:{responseMimeType:'application/json',responseJsonSchema:schema,temperature:0,maxOutputTokens:300}})});
    const payload=await response.json().catch(()=>({}));if(!response.ok)throw new Error(apiError(response.status,payload?.error?.message||`Gemini returned status ${response.status}.`));
    const raw=payload?.candidates?.[0]?.content?.parts?.map(part=>part.text||'').join('');if(!raw)throw new Error('No nutrition values could be read. Try a closer, clearer photo.');
    const label=JSON.parse(raw.replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''));
    byId('custom-name').value=label.name||byId('food-search').value.trim()||'Packaged food';byId('custom-portion').value=label.servingSize||'1 serving';
    byId('custom-calories').value=num(label.calories);byId('custom-protein').value=num(label.protein);byId('custom-carbs').value=num(label.carbs);byId('custom-fat').value=num(label.fat);
    status.textContent=label.notes?`Review the editable values. ${label.notes}`:'Values read. Review and edit them before adding.';openDialog(byId('custom-food-dialog'));
  } catch(error){status.textContent=`${error.message||'Could not read the label.'} You can enter the values manually.`;}
  finally{button.disabled=false;byId('label-photo-input').value='';}
}

function renderCalculator() {
  const profile=readJson(STORE.profile,{});
  const latestWeight=weights.slice().sort((a,b)=>a.date.localeCompare(b.date)).at(-1);
  if(profile.age) byId('calc-age').value=profile.age;
  if(latestWeight?.weight) { profile.weight=Number(latestWeight.weight);byId('calc-weight').value=profile.weight;localStorage.setItem(STORE.profile,JSON.stringify(profile)); }
  else if(profile.weight) byId('calc-weight').value=profile.weight;
  if(profile.height) byId('calc-height').value=profile.height;
  if(profile.sex) byId('calc-sex').value=profile.sex;
  if(profile.activity) byId('calc-activity').value=String(profile.activity);
  if(profile.protein) byId('calc-protein').value=profile.protein;
  if(profile.fat) byId('calc-fat').value=profile.fat;
  if(profile.age&&profile.weight&&profile.height) calculateTargets(false);
}
function calculateTargets(showToast=true) {
  const age=num(byId('calc-age').value), weight=num(byId('calc-weight').value), height=num(byId('calc-height').value);
  const factor=num(byId('calc-activity').value)||1.55, proteinPerKg=num(byId('calc-protein').value)||1.6, fatPerKg=num(byId('calc-fat').value)||.8, sex=byId('calc-sex').value;
  if(age<18||age>100||weight<30||weight>300||height<120||height>230) {
    byId('result-rmr').innerHTML='— <small>kcal</small>';
    byId('result-maintenance').innerHTML='— <small>kcal</small>';
    byId('result-bmi').textContent='—';
    byId('result-factor').textContent='—';
    byId('target-grid').innerHTML='<div class="calculator-empty"><span>✧</span><strong>Your plan will appear here</strong><p>Enter adult age, height, and weight in the fields to compare targets.</p></div>';
    if(showToast) toast('Enter an adult age, weight, and height in the shown ranges.');
    return false;
  }
  const resting=Math.round((10*weight)+(6.25*height)-(5*age)+(sex==='male'?5:-161));
  const maintenance=Math.round(resting*factor);
  const bmi=weight/((height/100)**2);
  byId('result-rmr').innerHTML=`${resting.toLocaleString()} <small>kcal</small>`;
  byId('result-maintenance').innerHTML=`${maintenance.toLocaleString()} <small>kcal</small>`;
  byId('result-bmi').textContent=bmi.toFixed(1);
  byId('result-factor').textContent=`× ${factor.toFixed(2)}`;
  const plans=[
    {name:'Maintenance',delta:0,label:'Estimated balance',className:'maintenance-plan'},
    {name:'Gentle cut',delta:-.10,label:'−10% calories'},
    {name:'Standard cut',delta:-.20,label:'−20% calories'},
    {name:'Lean bulk',delta:.05,label:'+5% calories'},
    {name:'Bulk',delta:.10,label:'+10% calories'}
  ];
  const calculatedPlans=plans.map(plan=>{
    const kcal=Math.round(maintenance*(1+plan.delta));
    const protein=Math.round(weight*proteinPerKg);
    const fat=Math.round(weight*fatPerKg);
    const carbs=Math.max(0,Math.round((kcal-(protein*4)-(fat*9))/4));
    return {...plan,kcal,protein,carbs,fat};
  });
  const savedTargets=readJson(STORE.dailyTargets,null);
  const previousGoal=num(localStorage.getItem(STORE.goal));
  const activePlan=calculatedPlans.find(plan=>plan.name===savedTargets?.plan)||(!savedTargets&&previousGoal?calculatedPlans.find(plan=>plan.kcal===previousGoal):null)||(!savedTargets?calculatedPlans[0]:null);
  if(activePlan){
    const updated={plan:activePlan.name,calories:activePlan.kcal,protein:activePlan.protein,carbs:activePlan.carbs,fat:activePlan.fat};
    localStorage.setItem(STORE.dailyTargets,JSON.stringify(updated));localStorage.setItem(STORE.goal,String(activePlan.kcal));
  }
  byId('target-grid').innerHTML=calculatedPlans.map(plan=>{
    const active=plan.name===(readJson(STORE.dailyTargets,{})||{}).plan;
    return `<article class="target-card ${plan.className||''} ${active?'selected-target':''}"><div class="target-card-header"><span>${plan.name}</span><span>${active?'Your active plan':plan.label}</span></div><div class="target-calories">${plan.kcal.toLocaleString()}<small>kcal / day</small></div><div class="target-macros"><span>Protein<b>${plan.protein} g</b></span><span>Carbs<b>${plan.carbs} g</b></span><span>Fat<b>${plan.fat} g</b></span></div><button class="quiet-button use-target" type="button" data-plan="${escapeHTML(plan.name)}" data-calories="${plan.kcal}" data-protein="${plan.protein}" data-carbs="${plan.carbs}" data-fat="${plan.fat}">${active?'Update my targets':'Set as my plan'} ↗</button></article>`;
  }).join('');
  byId('target-grid').querySelectorAll('[data-plan]').forEach(button=>button.addEventListener('click',()=>{
    const target={plan:button.dataset.plan,calories:num(button.dataset.calories),protein:num(button.dataset.protein),carbs:num(button.dataset.carbs),fat:num(button.dataset.fat)};
    localStorage.setItem(STORE.dailyTargets,JSON.stringify(target));localStorage.setItem(STORE.goal,String(target.calories));renderOverview();calculateTargets(false);toast(`${target.plan} saved as your ongoing target.`);
  }));
  localStorage.setItem(STORE.profile,JSON.stringify({age,weight,height,sex,activity:factor,protein:proteinPerKg,fat:fatPerKg}));
  renderOverview();
  if(showToast) toast('Your calorie and macro estimates are ready.');
  return true;
}

// Photo handling and Gemini nutrition estimate.
function setStatus(message,error=false) { const node=byId('scan-status');node.textContent=message;node.classList.toggle('error',error); }
function setPhoto(file) {
  if(!file) return;
  if(!file.type.startsWith('image/')) { toast('Choose an image file.');return; }
  selectedPhoto=file;if(photoPreviewUrl)URL.revokeObjectURL(photoPreviewUrl);photoPreviewUrl=URL.createObjectURL(file);
  byId('photo-preview').style.backgroundImage=`url("${photoPreviewUrl}")`;byId('photo-preview').hidden=false;byId('drop-content').hidden=true;byId('remove-photo').hidden=false;setStatus('Photo ready. Add details for a more useful estimate.');
}
function clearPhoto() { selectedPhoto=null;if(photoPreviewUrl)URL.revokeObjectURL(photoPreviewUrl);photoPreviewUrl=null;byId('photo-preview').hidden=true;byId('photo-preview').style.backgroundImage='';byId('drop-content').hidden=false;byId('remove-photo').hidden=true;byId('photo-input').value='';setStatus(''); }
async function prepareImage(file) {
  const source=await createImageBitmap(file),max=1280,scale=Math.min(1,max/Math.max(source.width,source.height));
  const canvas=document.createElement('canvas');canvas.width=Math.round(source.width*scale);canvas.height=Math.round(source.height*scale);canvas.getContext('2d',{alpha:false}).drawImage(source,0,0,canvas.width,canvas.height);source.close();
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.82));if(!blob)throw new Error('Could not prepare this photo. Try another image.');
  const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=()=>reject(new Error('Could not read this photo.'));reader.readAsDataURL(blob);});
  return {mimeType:'image/jpeg',data};
}
const nutritionSchema={type:'OBJECT',properties:{mealName:{type:'STRING'},items:{type:'ARRAY',items:{type:'OBJECT',properties:{name:{type:'STRING'},portion:{type:'STRING'},calories:{type:'NUMBER'},protein_g:{type:'NUMBER'},carbs_g:{type:'NUMBER'},fat_g:{type:'NUMBER'}},required:['name','portion','calories','protein_g','carbs_g','fat_g']}},notes:{type:'STRING'}},required:['mealName','items','notes']};
async function scanMeal() {
  const key=localStorage.getItem(STORE.key)||'';
  if(!key.trim()){setStatus('Add your Gemini API key in Settings to scan.',true);openDialog(byId('settings-dialog'));return;}
  if(!selectedPhoto){setStatus('Choose a meal photo first.',true);return;}
  const button=byId('scan-button');button.disabled=true;button.innerHTML='<span>◌</span> Estimating…';setStatus('Preparing your photo…');
  try {
    const image=await prepareImage(selectedPhoto),note=byId('scan-note').value.trim();
    const prompt=`You are a careful nutrition estimation assistant. Analyze this photo of one meal and list each visible food separately. Estimate realistic edible portion sizes in grams or common household measures, then estimate calories, protein, carbohydrates, and fat for each item. Do not claim hidden oil, sugar, sauces, or ingredients are visible. Use the user's note when provided. Mention meaningful uncertainty in notes. If the meal is unclear, make a reasonable best effort. Return ONLY JSON matching the requested schema. User note: ${note||'none'}`;
    setStatus('Estimating foods and portions with Gemini…');
    const model=(localStorage.getItem(STORE.model)||DEFAULT_MODEL).trim()||DEFAULT_MODEL;
    const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key.trim()},body:JSON.stringify({contents:[{role:'user',parts:[{text:prompt},{inline_data:{mime_type:image.mimeType,data:image.data}}]}],generationConfig:{responseMimeType:'application/json',responseJsonSchema:nutritionSchema,temperature:.2,maxOutputTokens:1200}})});
    const payload=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(apiError(response.status,payload?.error?.message||`Gemini returned status ${response.status}.`));
    const resultText=payload?.candidates?.[0]?.content?.parts?.map(part=>part.text||'').join('');if(!resultText)throw new Error('Gemini returned an empty result. Try a clearer photo.');
    const parsed=JSON.parse(resultText.replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''));
    const items=(Array.isArray(parsed.items)?parsed.items:[]).map(item=>({name:String(item.name||'Food'),portion:String(item.portion||''),calories:num(item.calories),protein_g:num(item.protein_g),carbs_g:num(item.carbs_g),fat_g:num(item.fat_g)}));
    if(!items.length)throw new Error('No foods were identified. Try another photo or add a clearer note.');
    scanDraft={name:String(parsed.mealName||activeMeal),type:activeMeal,items,notes:String(parsed.notes||''),source:'scan'};showReview();setStatus('');
  } catch(error) { setStatus(error.message||'The scan failed. Check your connection and try again.',true); }
  finally { button.disabled=false;button.innerHTML='<span>✦</span> Estimate meal'; }
}
function apiError(status,message) {
  if(status===400||status===404)return `Gemini could not use that model or request. Check the model name in Settings. ${message}`;
  if(status===401||status===403)return 'Gemini rejected the key. Check it in Settings and confirm API access in Google AI Studio.';
  if(status===429)return 'Google’s free-tier quota or rate limit was reached. Try later; the app will not switch to paid usage.';
  if(status===503)return 'Gemini is temporarily busy. Try again shortly.';
  return message;
}
function itemTotals(items) { return items.reduce((total,item)=>({calories:total.calories+num(item.calories),protein:total.protein+num(item.protein_g),carbs:total.carbs+num(item.carbs_g),fat:total.fat+num(item.fat_g)}),{calories:0,protein:0,carbs:0,fat:0}); }
function renderReviewItems() {
  byId('review-items').innerHTML=scanDraft.items.map((item,index)=>`<div class="review-row" data-index="${index}"><input aria-label="Food name" data-field="name" value="${escapeHTML(item.name)}" /><input aria-label="Portion" data-field="portion" value="${escapeHTML(item.portion)}" placeholder="portion" /><input aria-label="Calories" data-field="calories" type="number" min="0" step="1" value="${round(item.calories)}" placeholder="kcal" /><input aria-label="Protein grams" data-field="protein_g" type="number" min="0" step="0.1" value="${item.protein_g}" placeholder="P" /><input aria-label="Carbs grams" data-field="carbs_g" type="number" min="0" step="0.1" value="${item.carbs_g}" placeholder="C" /><input aria-label="Fat grams" data-field="fat_g" type="number" min="0" step="0.1" value="${item.fat_g}" placeholder="F" /><button class="item-remove" type="button" data-remove-item="${index}" aria-label="Remove food">×</button></div>`).join('');
}
function syncDraft() {
  if(!scanDraft)return;
  byId('review-items').querySelectorAll('.review-row').forEach(row=>{const item=scanDraft.items[Number(row.dataset.index)];if(!item)return;row.querySelectorAll('[data-field]').forEach(input=>{const key=input.dataset.field;item[key]=['calories','protein_g','carbs_g','fat_g'].includes(key)?num(input.value):input.value;});});
  scanDraft.name=byId('review-meal-name').value.trim()||activeMeal;
}
function updateReviewTotals() { syncDraft();const t=itemTotals(scanDraft.items);byId('review-calories').textContent=round(t.calories);byId('review-protein').textContent=round(t.protein);byId('review-carbs').textContent=round(t.carbs);byId('review-fat').textContent=round(t.fat); }
function showReview() {
  byId('review-meal-name').value=scanDraft.name;byId('review-meal-type').textContent=scanDraft.type.toLowerCase();
  byId('review-note').textContent=scanDraft.notes;byId('review-note').hidden=!scanDraft.notes;
  renderReviewItems();updateReviewTotals();openDialog(byId('review-dialog'));
}
function saveScan() {
  syncDraft();if(!scanDraft.items.length){toast('Add at least one food item.');return;}
  addEntry(scanDraft);closeDialog(byId('review-dialog'));scanDraft=null;clearPhoto();byId('scan-note').value='';byId('typed-food').value='';setTextStatus('');toast('Meal added to your log.');
}
function setTextStatus(message,error=false){const node=byId('text-status');node.textContent=message;node.classList.toggle('error',error);}
async function estimateTypedMeal(){
  const key=localStorage.getItem(STORE.key)||'',description=byId('typed-food').value.trim();
  if(!key.trim()){setTextStatus('Add your Gemini API key in Settings to estimate a typed meal.',true);openDialog(byId('settings-dialog'));return;}
  if(!description){setTextStatus('Describe the food and portion first.',true);byId('typed-food').focus();return;}
  const button=byId('estimate-text-button');button.disabled=true;button.textContent='Estimating…';setTextStatus('Estimating foods and portions with Gemini…');
  try{
    const model=(localStorage.getItem(STORE.model)||DEFAULT_MODEL).trim()||DEFAULT_MODEL;
    const prompt=`You are a careful nutrition estimation assistant. Estimate the nutrition in this described meal. Split it into foods where practical, use the portions the user gives, and estimate calories, protein, carbohydrates, and fat for each item. If a portion is missing, choose a modest common serving and mention the assumption. Do not invent a brand or precise ingredients. Return ONLY JSON matching the requested schema. User's meal: ${description}`;
    const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key.trim()},body:JSON.stringify({contents:[{role:'user',parts:[{text:prompt}]}],generationConfig:{responseMimeType:'application/json',responseJsonSchema:nutritionSchema,temperature:.2,maxOutputTokens:1200}})});
    const payload=await response.json().catch(()=>({}));if(!response.ok)throw new Error(apiError(response.status,payload?.error?.message||`Gemini returned status ${response.status}.`));
    const resultText=payload?.candidates?.[0]?.content?.parts?.map(part=>part.text||'').join('');if(!resultText)throw new Error('Gemini returned an empty result. Try a more detailed description.');
    const parsed=JSON.parse(resultText.replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''));
    const items=(Array.isArray(parsed.items)?parsed.items:[]).map(item=>({name:String(item.name||'Food'),portion:String(item.portion||''),calories:num(item.calories),protein_g:num(item.protein_g),carbs_g:num(item.carbs_g),fat_g:num(item.fat_g)}));
    if(!items.length)throw new Error('No foods were estimated. Add a little more detail and try again.');
    scanDraft={name:String(parsed.mealName||description.slice(0,60)),type:activeMeal,items,notes:String(parsed.notes||''),source:'ai-text'};showReview();setTextStatus('');
  }catch(error){setTextStatus(error.message||'The estimate failed. Check your connection and try again.',true);}
  finally{button.disabled=false;button.innerHTML='Estimate typed meal <span>→</span>';}
}

function openCustomFood() {
  byId('custom-name').value=byId('food-search').value.trim();byId('custom-portion').value='1 serving';
  byId('custom-calories').value='0';byId('custom-protein').value='0';byId('custom-carbs').value='0';byId('custom-fat').value='0';openDialog(byId('custom-food-dialog'));
}
function saveCustomFood() {
  const name=byId('custom-name').value.trim();if(!name){toast('Enter a food name first.');byId('custom-name').focus();return;}
  addEntry({type:activeMeal,name,portion:byId('custom-portion').value.trim()||'1 serving',calories:num(byId('custom-calories').value),protein:num(byId('custom-protein').value),carbs:num(byId('custom-carbs').value),fat:num(byId('custom-fat').value),items:[],source:'manual'});
  closeDialog(byId('custom-food-dialog'));byId('food-search').value='';renderFoodResults('');toast('Food added to your meal.');
}

function openDialog(dialog) { if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open',''); }
function closeDialog(dialog) { if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open'); }
function openSettings() {
  byId('api-key-input').value=localStorage.getItem(STORE.key)||'';byId('model-input').value=localStorage.getItem(STORE.model)||DEFAULT_MODEL;byId('calorie-goal').value=localStorage.getItem(STORE.goal)||'';openDialog(byId('settings-dialog'));
}
function saveSettings() {
  localStorage.setItem(STORE.key,byId('api-key-input').value.trim());localStorage.setItem(STORE.model,byId('model-input').value.trim()||DEFAULT_MODEL);
  const goal=num(byId('calorie-goal').value);if(goal)localStorage.setItem(STORE.goal,String(goal));else localStorage.removeItem(STORE.goal);
  closeDialog(byId('settings-dialog'));renderOverview();toast('Settings saved on this device.');
}
function exportDiary() {
  const blob=new Blob([JSON.stringify({format:'mealnotes-v2',exportedAt:new Date().toISOString(),meals,weights},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;link.download=`meal-notes-${todayKey()}.json`;link.click();URL.revokeObjectURL(url);toast('Diary backup downloaded.');
}

// Navigation and daily overview.
document.querySelectorAll('.nav-tab').forEach(button=>button.addEventListener('click',()=>setTab(button.dataset.tab)));
byId('open-calculator').addEventListener('click',()=>setTab('calculator'));
byId('open-weight').addEventListener('click',()=>{
  byId('weight-date').value=todayKey();byId('weight-value').dataset.edited='';setTab('progress');
  byId('weight-form').scrollIntoView({behavior:'smooth',block:'center'});byId('weight-value').focus({preventScroll:true});
});
byId('meal-overview-list').addEventListener('click',event=>{const button=event.target.closest('[data-open-meal]');if(button)setTab(button.dataset.openMeal);});
byId('entry-meal-label').textContent='BREAKFAST';
document.querySelectorAll('.entry-tab').forEach(button=>button.addEventListener('click',()=>{
  const mode=button.dataset.mode;document.querySelectorAll('.entry-tab').forEach(tab=>tab.classList.toggle('active',tab===button));
  byId('scan-pane').classList.toggle('active',mode==='scan');byId('type-pane').classList.toggle('active',mode==='type');
  if(mode==='type')renderFoodResults(byId('food-search').value);
}));
byId('calculator-form').addEventListener('submit',event=>{event.preventDefault();if(calculateTargets()){} });
byId('calculator-form').querySelectorAll('input,select').forEach(input=>input.addEventListener('change',()=>{
  if(byId('calc-age').value&&byId('calc-weight').value&&byId('calc-height').value)calculateTargets(false);
}));
byId('calculator-form').querySelectorAll('input').forEach(input=>input.addEventListener('input',()=>{
  if(byId('calc-age').value&&byId('calc-weight').value&&byId('calc-height').value)calculateTargets(false);
}));

// Photo scanner.
byId('photo-input').addEventListener('change',event=>setPhoto(event.target.files?.[0]));
byId('choose-photo').addEventListener('click',event=>{event.stopPropagation();byId('photo-input').click();});
byId('drop-zone').addEventListener('click',event=>{if(event.target.closest('button'))return;byId('photo-input').click();});
byId('drop-zone').addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();byId('photo-input').click();}});
byId('drop-zone').addEventListener('dragover',event=>{event.preventDefault();byId('drop-zone').classList.add('drag-over');});
byId('drop-zone').addEventListener('dragleave',()=>byId('drop-zone').classList.remove('drag-over'));
byId('drop-zone').addEventListener('drop',event=>{event.preventDefault();byId('drop-zone').classList.remove('drag-over');setPhoto(event.dataTransfer.files?.[0]);});
byId('remove-photo').addEventListener('click',event=>{event.stopPropagation();clearPhoto();});
byId('scan-button').addEventListener('click',scanMeal);
byId('estimate-text-button').addEventListener('click',estimateTypedMeal);
byId('typed-food').addEventListener('input',()=>{if(byId('text-status').classList.contains('error'))setTextStatus('');});

// Manual food search, portion editor, custom label-based entries.
renderFoodResults('');
byId('food-search').addEventListener('input',()=>{selectedFood=null;byId('selected-food-panel').hidden=true;renderFoodResults(byId('food-search').value);});
byId('clear-food-search').addEventListener('click',()=>{byId('food-search').value='';renderFoodResults('');byId('food-search').focus();});
byId('food-results').addEventListener('click',event=>{const button=event.target.closest('[data-food-index]');if(!button)return;const food=FOOD_LIBRARY[Number(button.dataset.foodIndex)];selectFood({...food,proteinPer100:food.protein,carbsPer100:food.carbs,fatPer100:food.fat});});
byId('custom-food-open').addEventListener('click',openCustomFood);
byId('custom-save').addEventListener('click',saveCustomFood);
byId('custom-cancel').addEventListener('click',()=>closeDialog(byId('custom-food-dialog')));
byId('online-food-search').addEventListener('click',searchOnlineFoods);
byId('usda-food-search').addEventListener('click',searchUsdaFoods);
byId('online-food-results').addEventListener('click',event=>{const button=event.target.closest('[data-online-food-index]');if(button)openFoodProduct(onlineProducts[Number(button.dataset.onlineFoodIndex)]);});
byId('online-food-results').addEventListener('click',event=>{const button=event.target.closest('[data-usda-food-index]');if(button)selectUsdaFood(window.usdaFoods?.[Number(button.dataset.usdaFoodIndex)]);});
byId('barcode-lookup').addEventListener('click',()=>lookupBarcode());
byId('barcode-input').addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();lookupBarcode();}});
byId('barcode-camera-open').addEventListener('click',startBarcodeCamera);
byId('barcode-camera-stop').addEventListener('click',()=>{stopBarcodeCamera();byId('barcode-camera-panel').hidden=true;});
byId('label-photo-choose').addEventListener('click',()=>byId('label-photo-input').click());
byId('label-photo-input').addEventListener('change',event=>scanNutritionLabel(event.target.files?.[0]));

// Seven-day nutrition review and local weight check-ins.
byId('weight-date').value=todayKey();
byId('weight-date').addEventListener('change',()=>{byId('weight-value').dataset.edited='';renderWeightProgress();});
byId('weight-value').addEventListener('input',()=>{byId('weight-value').dataset.edited='true';});
byId('weight-form').addEventListener('submit',event=>{
  event.preventDefault();
  const date=byId('weight-date').value,weight=num(byId('weight-value').value),note=byId('weight-note').value.trim();
  if(!date||weight<20||weight>350){toast('Enter a date and a weight from 20 to 350 kg.');return;}
  const existing=weights.findIndex(item=>item.date===date);
  const record={id:existing>=0?weights[existing].id:(crypto.randomUUID?crypto.randomUUID():String(Date.now())),date,weight,note,createdAt:existing>=0?weights[existing].createdAt:Date.now()};
  if(existing>=0)weights[existing]=record;else weights.push(record);
  localStorage.setItem(STORE.weights,JSON.stringify(weights));
  const latestWeight=weights.slice().sort((a,b)=>a.date.localeCompare(b.date)).at(-1);
  const profile=readJson(STORE.profile,{});
  if(latestWeight&&profile.age&&profile.height){
    profile.weight=Number(latestWeight.weight);localStorage.setItem(STORE.profile,JSON.stringify(profile));byId('calc-weight').value=profile.weight;
    calculateTargets(false);
  }
  byId('weight-value').dataset.edited='';renderProgress();renderOverview();toast('Weight check-in saved. Calculator targets use your latest check-in.');
});
byId('weight-history').addEventListener('click',event=>{const button=event.target.closest('[data-delete-weight]');if(!button)return;weights=weights.filter(item=>item.id!==button.dataset.deleteWeight);localStorage.setItem(STORE.weights,JSON.stringify(weights));renderProgress();toast('Weight check-in deleted.');});

// Edit or save AI scan results.
byId('review-items').addEventListener('input',updateReviewTotals);
byId('review-items').addEventListener('click',event=>{const button=event.target.closest('[data-remove-item]');if(!button)return;syncDraft();scanDraft.items.splice(Number(button.dataset.removeItem),1);renderReviewItems();updateReviewTotals();});
byId('add-review-item').addEventListener('click',()=>{syncDraft();scanDraft.items.push({name:'New food',portion:'1 serving',calories:0,protein_g:0,carbs_g:0,fat_g:0});renderReviewItems();updateReviewTotals();});
byId('save-scan').addEventListener('click',saveScan);
byId('review-cancel').addEventListener('click',()=>closeDialog(byId('review-dialog')));
byId('review-meal-name').addEventListener('input',updateReviewTotals);

// Entry list and backups.
byId('meal-entry-list').addEventListener('click',event=>{const button=event.target.closest('[data-delete-entry]');if(!button)return;meals=meals.filter(entry=>entry.id!==button.dataset.deleteEntry);persistMeals();renderAll();toast('Entry deleted.');});
byId('clear-meal').addEventListener('click',()=>{if(!confirm(`Clear today's ${activeMeal.toLowerCase()} log? This cannot be undone.`))return;meals=meals.filter(entry=>!(entry.date===todayKey()&&entry.type===activeMeal));persistMeals();renderAll();toast(`${activeMeal} log cleared.`);});
byId('export-button').addEventListener('click',exportDiary);
byId('import-button').addEventListener('click',()=>byId('import-input').click());
byId('import-input').addEventListener('change',async event=>{
  const file=event.target.files?.[0];if(!file)return;
  try{const content=JSON.parse(await file.text()),rows=Array.isArray(content)?content:content.meals;if(!Array.isArray(rows))throw new Error('This file is not a Meal Notes backup.');const valid=rows.filter(item=>item&&typeof item==='object'&&item.date&&item.type).map(item=>({...item,id:item.id||String(Date.now()+Math.random())}));const weightRows=Array.isArray(content.weights)?content.weights.filter(item=>item&&item.date&&num(item.weight)).map(item=>({...item,id:item.id||String(Date.now()+Math.random())})):[];if(!valid.length&&!weightRows.length)throw new Error('No meal or weight entries were found.');meals=[...meals,...valid];weights=[...weights,...weightRows];persistMeals();localStorage.setItem(STORE.weights,JSON.stringify(weights));renderAll();toast(`${valid.length} meals and ${weightRows.length} weight check-ins imported.`);}catch(error){toast(error.message||'Could not import that backup.');}finally{event.target.value='';}
});

// Settings, privacy, and installation.
byId('settings-open').addEventListener('click',openSettings);
byId('settings-save').addEventListener('click',saveSettings);
byId('settings-cancel').addEventListener('click',()=>closeDialog(byId('settings-dialog')));
byId('key-visibility').addEventListener('click',()=>{const input=byId('api-key-input'),show=input.type==='password';input.type=show?'text':'password';byId('key-visibility').textContent=show?'Hide':'Show';});
byId('forget-key').addEventListener('click',()=>{localStorage.removeItem(STORE.key);byId('api-key-input').value='';toast('Saved API key removed.');});
byId('privacy-open').addEventListener('click',()=>openDialog(byId('privacy-dialog')));
byId('privacy-close').addEventListener('click',()=>closeDialog(byId('privacy-dialog')));
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPromptEvent=event;});
window.addEventListener('appinstalled',()=>{installPromptEvent=null;byId('install-button').hidden=true;toast('Meal Notes installed.');});
byId('install-button').addEventListener('click',async()=>{
  if(installPromptEvent){installPromptEvent.prompt();await installPromptEvent.userChoice;installPromptEvent=null;return;}
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
  toast(ios?'In Safari, tap Share, then “Add to Home Screen”.':'Open the browser menu and choose “Install app” or “Add to Home screen”.');
});
for(const dialog of document.querySelectorAll('dialog'))dialog.addEventListener('click',event=>{if(event.target===dialog)closeDialog(dialog);});
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));

renderCalculator();renderAll();renderProgress();

