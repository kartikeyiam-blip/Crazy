# CRAZY — Vercel-ready website concept

A responsive, single-page static website prototype for the CRAZY drink-mix brand concept.

## Run locally
Open `index.html` in a browser. No build step or dependencies are required.

## Deploy to Vercel (free Hobby plan)
1. Create a GitHub account at https://github.com/ if you don't already have one.
2. Create a new repository, for example `crazy-brand-website`.
3. Upload `index.html`, `styles.css`, `script.js`, and `vercel.json` to the repository root.
4. Sign in at https://vercel.com/ using GitHub.
5. Choose **Add New → Project**, import your repository, and deploy.
6. Framework preset: **Other**. Build command: leave blank. Output directory: `.` (or leave the default if Vercel detects the static site).
7. Vercel will provide a public `*.vercel.app` URL.

## Important
- This is a visual concept only, not a live store.
- Sachet, tub and flavour designs are illustrative concepts, not final packaging or confirmed SKUs.
- No ingredients, nutrition facts, prices, health claims, certifications or launch dates are asserted.
- The email form is demo-only and does not collect or store email addresses. Connect a form or mailing-list service before using it to collect leads.
- Google Fonts are loaded from Google Fonts; the site still works with fallback fonts if unavailable.


## Customer price research survey

The site includes a "YOU SET THE PRICE" survey. It is market research only; CRAZY is not currently for sale and no final price is set.

### Connect survey responses to Google Sheets (free)

1. Sign in to Google and open https://script.google.com/.
2. Create a **New project**.
3. Copy the contents of `google-apps-script/Code.gs` from this repository into the Apps Script editor, replacing the starter code.
4. Click **Deploy → New deployment**. Select **Web app**.
5. Set **Execute as** to **Me** and **Who has access** to **Anyone**, then deploy and complete Google's authorization prompts.
6. Copy the Web app URL (it ends in `/exec`).
7. In this repository, open `script.js` and replace `PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with the URL. Commit the change to the deployment branch or main after review.
8. Deploy the updated site on Vercel. Submit a test response; the Apps Script creates a Google Sheet named **CRAZY — Customer Price Research** in the Google account that owns the script.

The sheet records the submission time, price preferences, packaging preference, and optional email. The survey is not a purchase form. Keep the Apps Script URL private to your website configuration where practical; anyone who obtains the deployed URL may submit responses. Review submissions for spam before using them for pricing decisions.
