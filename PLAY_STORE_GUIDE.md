# LearningPath – Full-Stack & Google Play Store Guide

## 1. Frontend + Backend + MySQL Database
- **Frontend:** `public/` (HTML5, CSS3, JavaScript — full-screen responsive layout)
- **Backend:** `server.js` + `backend/` (Node.js + Express + `cors` + `bcryptjs` + `jsonwebtoken`)
- **Database:** `database/mysql_schema.sql` (`learningpath` MySQL database: `users`, `courses`, `user_progress`, `quiz_results`)

### Run Locally with MySQL
1. Start MySQL (e.g. XAMPP Control Panel → Start MySQL).
2. Run:
   ```powershell
   npm start
   ```
   `server.js` automatically runs `database/mysql_schema.sql` on startup (and falls back cleanly to in-memory storage if MySQL is not configured on cloud hosts).

---

## 2. Mobile App (`com.mohanbabu.learningpath`, `targetSdk 36`)
- Inside the Capacitor Android app, `public/js/config.js` routes `/api/*` calls to `https://learningpath-m83v.onrender.com/api/*`.
- To sync any web changes into Android:
  ```powershell
  npm run mobile:sync
  ```

---

## 3. Generate Signed `.aab` & Publish on Google Play Console
1. Create your private release keystore:
   ```powershell
   keytool -genkey -v -keystore android\app\learningpath-release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias learningpath
   ```
2. Copy `android\keystore.properties.example` to `android\keystore.properties` and fill in your passwords.
3. Build the signed Play Store bundle:
   ```powershell
   cd android
   .\gradlew.bat bundleRelease
   ```
   Output: `android\app\build\outputs\bundle\release\app-release.aab`
4. Upload to Google Play Console with:
   - **Icon:** `play-store-assets/app-icon-512.png`
   - **Feature Graphic:** `play-store-assets/feature-graphic-1024x500.png`
   - **Privacy Policy URL:** `https://learningpath-m83v.onrender.com/privacy-policy.html`

---

## 4. Google Search Indexing & Android App Links (Open in App from Browser/Google)
1. **Push updates to GitHub / Render** so these updated files go live on `https://learningpath-m83v.onrender.com`:
   - `public/index.html` (SEO, OpenGraph, JSON-LD)
   - `public/sitemap.xml`
   - `public/.well-known/assetlinks.json`
   - `server.js` (explicit `/.well-known/assetlinks.json` route)
2. **Submit to Google Search Console & Bing Webmaster Tools** (so Google, Chrome, and Edge/Bing index your site):
   - **Google Search Console** (`https://search.google.com/search-console`): Add/open `https://learningpath-m83v.onrender.com` (verification meta tag is already in `public/index.html`) AND `https://mohanbabu2004.github.io/LearningPath/` → **Sitemaps** → submit `sitemap.xml` → **URL Inspection → Request Indexing**.
   - **Bing Webmaster Tools** (`https://www.bing.com/webmasters`, powers Microsoft Edge Search): Sign in → **Import from Google Search Console** (or add `https://learningpath-m83v.onrender.com/` and `https://mohanbabu2004.github.io/LearningPath/`) → submit `sitemap.xml` → **URL Submission**.
   - *(Note: Searching a single generic keyword like `"learningpath"` competes globally against `learningpath.microsoft.com` and `learningpath.ai`, so a custom domain or Play Store listing + backlinks is needed to rank on page 1 for `"learningpath"` alone.)*
3. **Add Play Store App Signing SHA-256** (once uploaded to Play Console):
   - In Play Console → **Setup → App signing**, copy the **App signing key certificate SHA-256 fingerprint**.
   - Add it to `sha256_cert_fingerprints` in `public/.well-known/assetlinks.json` and redeploy Render so tapping Google Search results on Android opens the Play Store-installed LearningPath app directly.
