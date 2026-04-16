# Muslim Traders Pricing Website

Static website for Muslim Traders (Mohallah Eid Gah, Chakwal) with:
- PTC and Velo price board
- Wholesale filer/non-filer visibility
- Contact and operations overview
- Mobile-friendly responsive layout

## Local Preview

Use any static server. Example:

```powershell
npx serve .
```

Then open the shown local URL in your browser.

## Deploy To Vercel

### Option 1: GitHub + Vercel Dashboard (recommended)
1. Push this folder to a GitHub repository.
2. Sign in to Vercel and click **Add New Project**.
3. Import the GitHub repository.
4. Framework preset can remain **Other** (static site).
5. Click **Deploy**.

### Option 2: Vercel CLI

```powershell
npm i -g vercel
vercel login
vercel
vercel --prod
```

## Data Notes
- Prices are populated from your provided sheet.
- Blank values in the sheet are shown as `n/a`.
- Included reference value from source sheet: `170` (unlabeled in screenshot).

## Files
- `index.html` - page structure and sections
- `styles.css` - visual design and responsive styling
- `script.js` - pricing dataset and table logic
- `vercel.json` - deployment config for Vercel
