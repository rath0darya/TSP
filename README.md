# Village Telecom Survey

A bilingual (English and Telugu), responsive village mobile-network survey website.

## Live hosting

This project is designed for **GitHub Pages only**. It uses static HTML, CSS and JavaScript. No PHP, MySQL, server-side processing, or external form service is used.

After enabling Pages, the site will be available at:

`https://rath0darya.github.io/TSP/`

## Enable GitHub Pages

1. Open the repository **Settings**.
2. Select **Pages** in the left menu.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then save.
5. Wait for the Pages deployment to finish. GitHub will show the published URL in Settings → Pages.

## Features

- English and Telugu language switch.
- Household details and multiple family members.
- Multiple SIM connections for each family member.
- Jio, Airtel, Vi, BSNL and Other operators.
- **Prepaid SIM connections only** (no postpaid option or postpaid data field).
- Network technology, signal strength, internet experience, call quality and problem fields.
- Responsive layouts for Android phones, tablets, laptops and desktop screens.
- Local dashboard showing counts and operator mix.
- CSV export of entries stored in the current browser.

## Important data and privacy limitation

**This version does not collect or transmit survey responses to a central database.** Entries are saved in the browser's `localStorage` on the device where they are entered. They are not visible to the repository owner, other visitors, or a central administrator. Clearing browser data, using a different browser/device, or private browsing may remove or isolate the entries.

The dashboard and CSV export only reflect data saved in the current browser. They are not village-wide statistics. Do not use this version for an official village-wide data collection campaign where central submission, secure administration, or shared reporting is required.

The form intentionally does not request Aadhaar numbers or phone numbers. Before collecting identifiable household information in any future server-backed version, add a clear privacy notice, informed consent, access controls, secure storage, and a retention/deletion policy.

## Repository security

This repository is public. Do not commit passwords, API keys, personal survey exports, or other confidential data.

## Files

- `index.html` — survey page and form templates
- `styles.css` — responsive layout and styling
- `app.js` — language switch, local storage, dashboard and CSV export
