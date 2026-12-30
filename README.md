# Jurist Legal Institute website

A responsive, zero-build static site for Jurist Legal Institute. It uses semantic HTML, Tailwind CSS via CDN, custom CSS, and vanilla JavaScript.

## Files

- `index.html` — page structure and CDN references.
- `css/styles.css` — custom layout, typography and responsive styles.
- `js/data.js` — editable English and Bangla content, focus areas, services, founder profile and contact locations.
- `js/app.js` — content rendering, language selection, category filtering, navigation and enquiry form.
- `images/Parvej Talukdar.jpeg` — founder portrait used on the page.
- `images/legal-library.webp` — locally bundled library photograph used by the home hero.
- `JULI-Institute-Profile.html` — bilingual, printable profile downloaded from the header.

The hero photograph is an Unsplash library image, bundled as WebP for reliable loading. Its source is `https://images.unsplash.com/photo-1507842217343-583bb7270b66` and it is used under the Unsplash License.

## Preview and languages

Open `index.html` with a local static server or publish the repository root. No build or package installation is required. The language toggle remembers the selected language; append `?lang=bn` to open directly in Bangla.

Tailwind CSS, Lucide icons and Google Fonts load from their respective CDNs. Custom component styles are local; Tailwind utility layout requires its CDN to load.

## Contact form and verified details

The enquiry form validates input and prepares a message in the visitor's email application. It does not send, record or confirm a booking. No phone number, unverified credentials, faculty members, success metrics or unsupported course claims are shown. Legal outcomes are not guaranteed.
