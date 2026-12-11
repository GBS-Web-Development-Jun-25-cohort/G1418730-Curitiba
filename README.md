# Curitiba City Guide

A responsive city guide website about **Curitiba**, the capital of Paraná in southern Brazil.
It helps visitors discover the city's main attractions, plan their visit and keep a list of their favourite places.

Built for the **CPU4104 Web Development** summative assessment (S1), using only **HTML, CSS and JavaScript (DOM manipulation)**, with no frameworks or libraries.

- **Student:** Daniel Camargo Moreira
- **Student ID:** G1418730
- **Module:** CPU4104 Web Development
- **Lecturer:** Dr Taiwo Marcus Akinmuyisitan
- **Institution:** Global Banking School, London
- **Partner:** Bath Spa University (BSU)

**Live website:** https://gbs-web-development-jun-25-cohort.github.io/G1418730-Curitiba/  
**GitHub repository:** https://github.com/GBS-Web-Development-Jun-25-cohort/G1418730-Curitiba  
**Figma design:** https://www.figma.com/design/S3ArH5NqD456ExPrq5LJQu/Curitiba-City-Guide

---

## Pages

| Page | File | Content |
|---|---|---|
| Home | `pages/index.html` | Hero with rotating photos (caption, dots and Pause button) and search bar, "Explore Curitiba" (why visit + category links), 6 "Must-sees in Curitiba" cards and "Plan your trip to Curitiba" (airport, accommodation, public transport, tourism information) |
| Attractions | `pages/attractions.html` | 16 attractions (photo with credit, category, description and location) with category filters, live search, "View details", "Map" and "Add to Favourites" buttons, and the "Find Them on the Map" section |
| My Places | `pages/favourites.html` | The places saved by the visitor as cards (photo, category, location), with "View details" and "Remove" buttons, and an empty state |
| About | `pages/about.html` | "What Makes Curitiba Distinctive": introduction, large photo, six fact cards, two captioned photos, food and day trips, quick facts table, image credits table and sources |
| Contact | `pages/contact.html` | "Visitor Enquiries" form (text, email, phone, radio buttons, month, drop-down lists, checkboxes, message with character counter) with validation and a success message |

## Folder structure

```
Curitiba City Guide/
├── README.md
├── favicon.ico
├── index.html           Opens pages/index.html (so the main link of the site works)
├── evidence/            Screenshots of the Figma design, W3C validator and Lighthouse tests
├── css/
│   └── style.css        All the styles, including the mobile media queries at the end
├── js/
│   └── script.js        All the JavaScript, used by every page
├── media/
│   └── images/          Photos (WebP) and icons (SVG)
└── pages/
    ├── index.html
    ├── attractions.html
    ├── favourites.html
    ├── about.html
    └── contact.html
```

## How to run

1. Open the project folder in Visual Studio Code.
2. Right-click `pages/index.html` and choose **Open with Live Server**, or open the file directly in a browser.
3. An internet connection is needed for the Google Fonts (Inter) and the embedded Google Map.

## JavaScript features (`js/script.js`)

The script is loaded in the `<head>` of every page, and all the code runs inside `document.addEventListener('DOMContentLoaded', ...)`, so it only starts after the HTML has loaded (same pattern as the examples from class).

1. **Favourites** – the "Add to Favourites" button adds or removes an attraction. The list is kept in `localStorage`, so it stays after the page is closed. The menu shows the total in a small badge next to "My Places" on every page, and the My Places page builds one card per place with `createElement` and lets the visitor remove places.
2. **Filter by category** – the buttons All, Parks, Landmarks, Museums, Culture, Food and Shopping show only the matching cards.
3. **Search** – filters the cards while the visitor types. A search made on the Home page is sent to the Attractions page in the address (`attractions.html?q=park`). A message appears when nothing matches.
4. **Show / hide details** – "View details" opens extra visitor information on each card and changes to "Hide details".
5. **Form validation** – checks first name, last name, email, "Have you visited Curitiba before?", message and the consent checkbox; the phone is required only when the visitor chooses a reply by phone. It shows an error under each wrong field, counts the characters left in the message, and replaces the form with a "Thank you" message when everything is correct. The Reset button also clears the errors.
6. **Rotating hero images** – an array of photos and `setInterval()` change the Home hero image every 5 seconds. Clicking the image shows the next one, the dots choose a photo, the caption shows the photo credit, and the rotation stops with the Pause button or while the mouse is over the hero.
7. **Map of the attractions** – each card's "Map" button has a `data-place` attribute, and the "Show on the map" list (`<select>`) has one option per attraction; a click or a new choice changes the `src` of the Google Map so it shows that place.
8. **Menu button** – on phones and tablets the menu is hidden behind a button with three lines; a click adds or removes the class `open` on the menu and changes `aria-expanded`, so screen readers know if it is open.

Techniques used (Week 4): `getElementById`, `querySelector`, `querySelectorAll`, `addEventListener`, `DOMContentLoaded`, `createElement` / `appendChild`, `style.display`, arrow functions, the event object (`ev.target`), `preventDefault()`, `innerText` / `innerHTML`, `setAttribute` / `removeAttribute`, `classList`, arrays (`push`, `filter`, `forEach`) and timer functions (`setInterval`, `clearInterval`).

## Responsive design (mobile first)

- The CSS follows the **mobile-first** approach: the main rules are written for phones, and `@media (min-width: ...)` queries at the end of `style.css` add the changes for larger screens (401px, 481px, 601px, 701px and 769px and up).
- Layouts are built with **Flexbox** (and CSS Grid for the attraction cards).
- The `viewport` meta tag is included on every page.

## Accessibility

- Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`.
- Every image has descriptive alternative text; decorative icons use `alt=""`.
- The current page is marked in the menu with `aria-current="page"`.
- Buttons use `aria-pressed` and `aria-expanded`; form errors use `aria-invalid` and `aria-describedby`.
- Visible focus styles for keyboard users, and animations are turned off for users who prefer reduced motion.

## SEO

Every page has its own `<title>`, a `meta description`, an `author` meta tag and Open Graph tags (`og:title`, `og:description`, `og:image`...) that control how the page looks when it is shared on social media. Each page has one `<h1>` followed by `<h2>` sections.

## Analytics

The Google tag (Google Analytics 4, Measurement ID `G-197BR9H4ZR`) is installed at the top of the `<head>` of every page. It counts the visits to the published website on GitHub Pages: the Realtime report shows the active users (`evidence/Analytics-realtime.png`).

## Testing and fixes

The pages were tested with the **W3C Markup Validator** and **Lighthouse** (Chrome DevTools). Two problems were found and fixed; the screenshots are in the `evidence/` folder.

| # | Problem | Cause | Fix | Evidence |
|---|---|---|---|---|
| 1 | The W3C validator showed the error "Stray end tag `main`" on the Home page. | `pages/index.html` had two `</main>` closing tags. | Removed the extra `</main>`; the validator now shows "No errors or warnings". | `Problem1.png`, `Fix1.png` |
| 2 | Google Analytics was not counting visits. | The tag loaded the Tag Manager file (`gtm.js`) and had no `gtag('config', ...)` line, so no page views were sent. | Replaced it on all 5 pages with the official Google Analytics 4 tag (`gtag/js?id=G-197BR9H4ZR` and `gtag('config', 'G-197BR9H4ZR')`). | `Problem2.png`, `Fix2.png`, `Analytics-realtime.png` |

After the fixes, all five pages pass the W3C validator (`Validator-*.png`) and score 100 for Accessibility in Lighthouse (`Lighthouse-*.png`).

## Design

The site follows a prototype made in **Figma** (desktop, tablet and mobile views):
[Curitiba City Guide](https://www.figma.com/design/S3ArH5NqD456ExPrq5LJQu/Curitiba-City-Guide)

Screenshots of the three views are in the `evidence/` folder (`Figma-desktop.png`, `Figma-tablet.png`, `Figma-mobile.png`).

Colour palette of greens inspired by the city's parks: #21421F, #45664F, #6BA058, #BDC570 and #DDE3B0 (listed at the top of `css/style.css`). The logo is a line drawing of Curitiba landmarks (Botanical Garden, Oscar Niemeyer Museum, Wire Opera House), saved as an SVG so it stays sharp at any size.

## Credits

- **Photos:** licensed from Dreamstime, Unsplash, Wikimedia Commons and the Prefeitura de Curitiba (SMCS). The full list, with photographers and links, is on the **About** page under "Image credits".
- **Map:** Google My Maps.
- **Font:** Inter, from Google Fonts.
- **Information sources:** IBGE, Prefeitura de Curitiba, Wikipedia, Lonely Planet and Britannica (links on the About page).
