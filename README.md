# Dr. Thomas Wuyts

A plain static website in Dutch, English and French. Edit the HTML, CSS and JavaScript files directly. Hosting needs no build step, package manager or dependency installation.

## Edit and preview

- `index.html`: home page.
- `over-thomas.html`: biography and education.
- `gynaecologie.html`, `zwangerschap.html`, `chirurgie.html`: expertise pages.
- `locaties.html`: practice addresses, weekly schedule and direct online booking links.
- `faq.html`: frequently asked questions.
- `privacy.html`: privacy information.
- `assets/style.css`: shared styling and responsive layout.
- `assets/main.js`: mobile menu and the map selection.
- `en/`, `fr/`: directly editable English and French versions of the pages.
- `assets/`: optimized photographs, favicon and social sharing image.
- `assets/locations-map.svg`: local geographic overview map; no remote map tiles or API key. Selection and route links are handled in `assets/main.js`.
- `robots.txt`, `sitemap.xml`: search-engine crawling and page discovery.
- `404.html`: page for missing URLs, if supported by your host.

Double-click `index.html` to preview it locally. Relative page links and asset paths also work when opening the files directly. After editing a file, save and refresh the browser.

Navigation and footer markup are included in each HTML page. If you change a shared link or label, make the same edit in the affected pages in all three languages.

## Languages

Edit the Dutch pages at the root and their counterparts in `en/` and `fr/` directly. Keep appointment details and FAQ answers aligned across all three versions.

The NL / EN / FR links in the header open the equivalent page in the selected language. Each version has its own URL, and hreflang links connect the versions.

The map image (`assets/locations-map.svg`) contains Dutch place names; they are not translated.

## GitHub Pages review preview

The files are ready for a GitHub Pages project site at:

https://alexanderwuyts.github.io/drthomaswuyts/

1. Commit and push the files to the existing `main` branch on GitHub.
2. Open the repository's **Settings → Pages**.
3. Set **Source** to **Deploy from a branch**.
4. Select **main** and **/(root)**, then click **Save**.
5. Leave **Custom domain** empty. Wait for GitHub's Pages deployment to finish, then use the URL displayed there.

No npm, build command or custom domain is needed. `.nojekyll` tells GitHub to serve the static files directly. The original GitHub remote is unchanged. Nothing has been pushed automatically.

The review website is publicly accessible. All pages retain `noindex`; this asks search engines to exclude them, but does not restrict who can visit. `robots.txt` allows crawling so page-level noindex can be read. On a GitHub Pages project site, robots rules are ultimately controlled at the host root; page-level noindex is the relevant review setting here. Do not submit the draft sitemap for indexing.

Relative links and asset paths work on the GitHub project subpath and when opening `index.html` directly. Absolute canonical, social sharing and structured-data URLs now use the expected GitHub Pages address.

## Other static hosting

Upload the root `.html` files, `en/`, `fr/`, `assets/`, `robots.txt` and `sitemap.xml` to your chosen host. No build command is needed. If the host asks for a publish directory, choose the repository root (`.`). Original JPEGs, README, LICENSE and `tmp/` are not needed to run the website.

## Before public launch

1. Have Thomas approve the copy, credentials, locations and expertise descriptions, the medical FAQ, and the English and French translations (ideally read by a native speaker).
2. Verify the four practice addresses and official booking links in `locaties.html`. If these change, also update the Person workLocation addresses in the JSON-LD of all main pages.
3. When moving to a custom domain, replace every `https://alexanderwuyts.github.io/drthomaswuyts` occurrence in all language versions and in `sitemap.xml`. This updates canonical links, hreflang links, social sharing images, JSON-LD URLs and the sitemap in all languages.
4. Finalize the privacy page with the actual hosting and contact details.
5. Replace `noindex,follow` with `index,follow,max-image-preview:large` in the content pages in all three languages when ready for indexing. Keep `privacy.html` and `404.html` as noindex if desired.
6. Keep `Allow: /` in `robots.txt` and add a `Sitemap:` line containing the final absolute sitemap URL. On GitHub Pages, the effective robots.txt must be served from the host root, not a project subpath.
7. Check the live links and submit the sitemap in Google Search Console after verifying ownership.

## SEO included

Static readable HTML, unique page titles and descriptions, canonical URLs, Dutch language metadata, social sharing tags, Person/WebSite/WebPage/breadcrumb JSON-LD, an XML sitemap, internal navigation and responsive WebP images with alt text and explicit dimensions. Below-the-fold images load lazily. There are no external fonts, analytics or tracking scripts.

Search indexing remains disabled until the details and final domain are confirmed. No addresses, booking links, ratings or registration details have been invented.

## Map sources and editing

The locations page uses an offline SVG overview with four selectable markers and a matching location list. Both work with mouse, touch and keyboard. The selected address and Google Maps directions link update together. Without JavaScript, the map remains visible and the original address/booking links remain available.

Map geometry is © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), under ODbL 1.0, downloaded through the Overpass API on 1 December 2026. `assets/locations-map-data.json` contains the simplified source geometry and licence information. The visible map includes attribution. The practice address coordinates were checked using the [Digitaal Vlaanderen Geolocation Service](https://geo.api.vlaanderen.be/geolocation).

This is a regional overview, not a navigation map. Leader lines connect the spaced labels to address points because the two Antwerp practices are close together. Use the external route link for navigation. No third-party service is contacted to display or select the map; Google Maps is opened only when a visitor follows a route/address link.

When a practice moves, update its card and structured address data, the location data in `assets/main.js`, and its coordinate/leader line/marker position in the map assets and HTML. No build command is needed to edit or host these files.
