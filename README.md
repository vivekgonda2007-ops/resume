# Resume & Bio-Data Website (Programming Assignment-1)

A multi-page responsive website containing **Home**, **Resume**, **Bio-Data**, and **Contact** pages built using semantic **HTML5**, **CSS3**, **jQuery**, and **JavaScript**.

## Project Structure

- `index.html` — Portfolio overview with dynamic greeting, profile summary, and quick highlights.
- `resume.html` — Resume with education table, jQuery-filterable technical skills, expandable project cards, certifications, and print/PDF support.
- `biodata.html` — Bio-data with personal particulars, family details, definition-list contact block, live table search, accordion controls, and declaration.
- `contact.html` — HTML5 contact form with client-side jQuery/JavaScript validation.
- `css/styles.css` — Responsive Flexbox/Grid layout, light/dark theme variables, and `@media print` rules.
- `js/main.js` — jQuery + JavaScript interactivity (theme persistence, mobile menu, skill filters, accordions, live search, form validation).

## Before Submitting

Replace the sample details (college name, email, phone number, address, family details, marks/CGPA, and projects) in `index.html`, `resume.html`, `biodata.html`, and `contact.html` with your real details.

## Hosting on a Cloud Platform

### Option 1: Netlify Drop (Fastest — No CLI Needed)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) and sign in.
2. Drag and drop the `resume-biodata-website` folder onto the page.
3. Netlify publishes the site immediately and gives you a live `https://<site-name>.netlify.app` URL.

### Option 2: GitHub Pages
1. Create a public GitHub repository (e.g., `resume-biodata-website`).
2. Push all files from this folder to the `main` branch.
3. Open **Settings → Pages → Build and deployment**, choose **Deploy from a branch** (`main`, `/ (root)`), and save.
4. Your site will be live at `https://<your-username>.github.io/resume-biodata-website/`.

### Option 3: Cloudflare Pages
1. Sign in to Cloudflare Dashboard → **Workers & Pages → Create → Pages → Direct Upload**.
2. Upload the `resume-biodata-website` folder and deploy to get a `*.pages.dev` URL.
