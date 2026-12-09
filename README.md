# ozayr.studio

The studio site at [www.ozayr.studio](https://www.ozayr.studio): a static page served by GitHub Pages. No build step and no framework. Open `index.html` through any local web server to work on it.

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

(The scripts are ES modules, so opening the file directly with `file://` does not run them.)

## Folders

```
index.html                     the page: markup and English copy (the default)
assets/
  css/
    tokens.css                 brand colours, type scale, spacing, motion, the font faces
    base.css                   reset, type roles, links, buttons, selection and focus
    layout.css                 section heights, the wrap, ink ground, header and phone menu
    sections.css               each section in page order, then tablet and phone rules
  js/
    main.js                    language switch, prices, phone menu, hero entrance
    i18n.js                    English and Hungarian copy, prices in USD and EUR
    effects/
      word-highlight.js        the About statement lighting up word by word on scroll
      proximity-wordmark.js    the footer name thinning near the pointer
  fonts/instrument-sans/       Instrument Sans variable font, self-hosted (OFL.txt)
  img/                         favicon, social image, work screenshots
samples/                       the three live samples linked from Recent work
```

## Sections and screens

The page is planned as screens. At 1440x900, 1280x800 and 1920x1080 every section is exactly one or two screen heights:

| Section | Screens |
|---|---|
| Hero | 1 |
| About the studio | 1 |
| Recent work | 2 (samples, then Nook Home) |
| Services | 1 |
| Process | 1 |
| Pricing | 1 |
| Questions | 1 |
| Contact and footer | 1 |

A section's height is `--h` screens (`style="--h: 2"` in the markup). On phones `--hm` sets it, on tablets `--ht`. When a window is shorter than the content (small laptops, tablets), the section grows rather than cutting or overlapping the next one.

## Languages and prices

All visible copy lives in `assets/js/i18n.js` under `en` and `hu`. English shows prices in US dollars and Hungarian in euros (`PRICES`). The choice is remembered in the browser and defaults to Hungarian for Hungarian-language browsers.

## Motion

- The hero arrives once on load. The picture never fades.
- The About statement lights up word by word as it scrolls through the screen.
- The footer name reacts to a mouse pointer.
- Buttons step up 1px on hover and press down at 98.5%.

With reduced motion turned on, all of it stays still.

## Credits

- Instrument Sans by the Instrument Sans Project Authors, SIL Open Font License 1.1.
- The two scroll and pointer effects are plain-JavaScript versions of ideas from React Bits ([reactbits.dev](https://reactbits.dev)). The Framer design uses the React Bits components directly (MIT + Commons Clause), so they must not ship inside Framer templates for sale.
