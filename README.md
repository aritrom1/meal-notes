# Meal Notes

![Android debug APK build](https://github.com/aritrom1/meal-notes/actions/workflows/android-build.yml/badge.svg?branch=main)

A personal, installable meal journal. It has no app account, subscription, or app server. Daily meals, weight records, calculator settings, and the Gemini API key are saved in the browser on the device you use.

## Build status

GitHub Actions builds the Android debug APK for pull requests and updates to `main`. Download the `meal-notes-android-debug` artifact from a successful workflow run; artifacts are retained for 14 days. This is an unsigned personal-use debug build, not a Play Store release.

## Start on this computer

A personal, installable meal journal. It has no app account, subscription, or app server. Daily meals, weight records, calculator settings, and the Gemini API key are saved in the browser on the device you use.

## Start on this computer

1. Install Python 3 if needed.
2. Double-click `start.bat` (or use PowerShell: `./start.ps1`). Keep the console window open.
3. Open [http://127.0.0.1:4173](http://127.0.0.1:4173).

That local address works only on this computer. For phone installation, publish the static app to a public HTTPS URL as described below.

## Install on a phone

### Android APK

The repository contains the Android app source and build setup. To build an APK on Windows, install Node.js 22 or newer, Java 21, and Android Studio with Android SDK Platform 36 and Build Tools 35. From the project folder, run:

```powershell
npm ci
npm run android:build
```

The APK is created at `android/app/build/outputs/apk/debug/app-debug.apk`. Copy it to your phone (for example, over USB), open it from **Files/Downloads**, allow your file app to **Install unknown apps** when Android prompts, then tap **Install**. This is a personal debug build, not a Play Store release.

The build script copies the current `index.html`, `styles.css`, `app.js`, manifest, icon, and service worker into the Android app before building.

This APK stores its diary and Gemini key separately from the website/PWA. Enter the key again in the APK’s **Settings**; use **Export diary** on the website and **Import backup** in the APK if you want to move existing entries. Photo estimates and online food lookup need an internet connection.

### Website/PWA

The app is also a Progressive Web App (PWA). A free option is GitHub Pages. On GitHub Free, the repository and published page need to be public. The app has no login. Meal data and the API key stay in each user's browser and are not in the repository.

1. In this repository, open **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose **main** and **/(root)**, then save. Leave **Custom domain** blank.
2. Open the HTTPS Pages URL on your phone.
   - Android: use Chrome's **Install app** action or the browser menu's install option.
   - iPhone: use Safari **Share → Add to Home Screen** and choose **Open as Web App** if offered.

GitHub Pages setup: https://docs.github.com/en/pages/getting-started-with-github-pages

## Gemini photo estimates

In the app, open **Settings → Get a free API key**, create a key in Google AI Studio, and paste it into Settings. Leave the model as `gemini-3.5-flash-lite`. Keep Google Cloud billing turned off. Google sets model-specific free quotas that can change; when a quota is reached, scans pause instead of switching to paid usage. Google says free-tier API content may be used to improve its products, so only send photos you are comfortable sharing.

## Using the tabs

- **Today** shows calories eaten against the selected calorie target (for example, 1,500 / 2,000 kcal), plus protein, carbs, and fat against their saved gram targets. Choose a plan in the calculator to save all four daily targets. Use **Update weight** to log a check-in; your latest saved weight also updates the calculator profile and refreshes a saved plan.
- **Progress** summarizes the last 7 calendar days, including calorie totals, per-logged-day averages, macro totals by day, and meal-by-meal calories. Expand **View meal log** under any day to see foods grouped by Breakfast, Lunch, Snacks, and Dinner, with portions and calories/protein/carbs/fat. It also stores dated weight check-ins and shows a recent weight trend.
- **Calorie calculator** takes age, equation reference, height, weight, activity, and protein/fat targets. It estimates resting energy with Mifflin–St Jeor, estimates maintenance using an activity multiplier, and compares maintenance, 10%/20% deficits, and 5%/10% surpluses. Protein and fat use your selected grams-per-kilogram settings; carbs fill the remaining calorie target. BMI is shown as a reference only. Calculator inputs and your chosen calorie/macro plan are saved on this device. Recalculate anytime by updating the calculator fields; saving a new latest weight check-in also refreshes the chosen plan.
- **Breakfast, Lunch, Snacks, Dinner** each have separate logs and totals. Use **Scan photo** for a Gemini estimate, then review it before saving. Under **Type food**, describe a meal in your own words for a Gemini estimate, search the small local reference list and enter a portion in grams, or enter values from a package/recipe label.
- Under **Type food**, search USDA FoodData Central for generic and branded foods, or search Open Food Facts for packaged products. The online databases send the search words or barcode to those services and need an internet connection. Open Food Facts is community-contributed and some products have missing or old facts; USDA's built-in demo API key has lower request limits. These are broad food catalogs, not literally every recipe or product. Pick the closest match, then change its portion, calories, protein, carbs, and fat before saving. The barcode camera needs browser camera permission and a supported browser; typing barcode digits is the fallback.
- The built-in quick list includes common Indian foods such as poha, upma, idli, dosa, roti, paratha, dal, chole, rajma, sambar, biryani, paneer dishes, pav bhaji, and Indian sweets. Cooked dish values are typical recipe estimates per 100 g; adjust them to match your ingredients, oil, and portion, or use the package-label scanner.
- **Photo nutrition label** uses Gemini to read the serving size, calories, protein, carbs, and fat, then opens an editable form for review. It uses the same Gemini key/quota as meal photo estimates. You can also add values manually from a package, recipe, or another source.

Food database sources: [USDA FoodData Central](https://fdc.nal.usda.gov/) publishes data under CC0 and asks apps to credit it. [Open Food Facts](https://world.openfoodfacts.org/) is an open, community-contributed food product database; check its terms and attribution requirements for reuse.

The calculator is an estimate for adults, not an exact measurement or medical plan. The Mifflin–St Jeor equation is a predictive equation and individual needs can differ. Food-library entries are general per-100 g references; recipes and brands vary. A photo cannot reliably reveal exact portion size or hidden ingredients. Edit estimates before saving.

## Data and backups

There is no cloud diary or sync between devices. The meal and weight history belongs to the browser and site address where you use the app. The Android APK has separate local storage. Export a JSON backup from **Today** before clearing browser data or moving devices; use **Import backup** to restore it. Meal photos are sent to Gemini only when you request a photo scan and are not saved in the meal log. Text estimates use the same Gemini API key and free-tier quota as photo estimates.
