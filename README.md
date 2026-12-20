# ILCHAMUS Indigenous Women and Youth Network website (v2)

Static site, no build step. Open `index.html` in a browser, or upload the whole folder to any web host.

## What changed from the previous version
- Mobile menu, forms, gallery filter and viewer, and donation tabs now work on every page (one small script: `js/ilchamus.js`, plus Bootstrap).
- Removed the unused template libraries and about 225 unused or empty image files. Size went from 7.4 MB to about 1.4 MB.
- Removed stock photos of children. Branded pattern tiles stand in until you add your own photos.
- Real ILCHAMUS logo added (header, footer, hero, favicon). It was cropped from a card photo, so replace `images/logo.png` with the original artwork when you have it.
- Icons are now bundled locally (`webfonts/`), so they work offline and without a CDN.
- Footer contrast fixed, no horizontal scrolling on phones, "and" used instead of "&", skip link and social-sharing tags added to every page.

## Replace before going live (search for `PLACEHOLDER`, `[INSERT` and `href="#"`)
- Photos: `images/abt1.jpg`, `abt2.jpg`, `abt3.jpg` (home story), `cta-bg1.jpg`, `serv-i1.png` to `serv-i4.png` (program icons), `footer-bg.jpg`. Keep the filenames or edit the pages.
- Stats, story, leadership names, heritage text (confirm with elders), registration number.
- Donation details (Paybill, Till, bank). They are not live until you add real numbers.
- Social links, map embed, report downloads.
- Phone lines: assign departments once confirmed.
- `og:image` in each page head: make it an absolute URL once the domain is live.

## Make the forms send real messages
Forms currently validate and show a demo message only. To send for real, create a form at formspree.io (or similar) and add its address to each form tag, for example:
`<form class="js-form" data-endpoint="https://formspree.io/f/YOUR_ID">`
