# Tekhen Paris

English edition of the static watch catalogue. Node.js 22 or newer generates all 16 pages without installing dependencies.

## Preview and build

- Run `npm.cmd run dev` and open http://127.0.0.1:5173/. Reload after editing. For a phone on the same private Wi-Fi network, run `npm.cmd run dev -- --lan` and use the local address printed in the terminal. Stop the server with Ctrl+C.
- Run `npm.cmd test` to build and check page links, assets, watch specifications and contact options. Open `dist/index.html` in a browser to review the build.
- Run `npm.cmd run portable` to build, test and export the self-contained `.preview/Tekhen-Paris-EN.html`. The file includes the images, styles and scripts for offline viewing. Regenerate it after changes.
- For web hosting, deploy only `dist`. The built website is included in the repository. Keep original images, notes and local snapshots private. Publication is manual.

## Editing the site

- `src/models.js` holds the seven references, prices, colours, sizes, contact address and legacy image URLs.
- `src/build.js` generates the home page, catalogue, product pages, workshop, story, contact and privacy pages. `src/layout.js` contains shared components, navigation, footer and metadata.
- `site/style.css` and `site/app.js` control layout, galleries, search, filters, size selection and email drafts.
- The home collection, catalogue and related watches show clickable images only. Prices appear on individual product pages.
- Preserve the approved assets in `site/media`. The two campaign images, nine front views and three casebacks use generated imagery based on component references. The dial enlargements use the front views. Originals are in `imagenes/estudio`. The legacy photo import can override the approved front images and is separate from the build.
- Both collections have silver hour and minute hands. The E616 has a gold seconds hand with a circle. All R831 variants have a straight silver seconds hand, including the five-link R831j.

## Before launch

1. Check the studio views against physical watches, particularly the dial inscriptions, markers, bezels and bracelets. Some AI-generated details may differ.
2. Confirm pricing, sizes, materials, lead times, shipping, warranty, returns and privacy information with the founders. Previous sources disagreed on 904L and 914L steel.
3. Test the commercial inbox. Visitors send enquiries from their own email app. There is no order backend, inventory sync, cart or payment processing.
4. Confirm the domain before adding canonical URLs, absolute social image URLs, a sitemap and redirects from the previous shop.
