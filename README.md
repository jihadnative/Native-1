# Native — studio site

The site for Native, a writing & design studio. It is plain HTML, CSS and
JavaScript with no build step and no dependencies: open it through any static
file server and it runs.

## Run it locally

```bash
cd ~/Documents/Native
python3 tools/serve.py
```

Then open http://localhost:5240/. (`tools/serve.py` opens `/about`, `/writing` and
`/writing/<name>` as Netlify does; plain `python3 -m http.server` serves only
`/grid.html` and loses the page on a reload.)

The site must be served, not opened as a file, because it fetches its own files
(the writing articles, `assets/places.json`).

### See it on a phone

Either:

- **Same Wi-Fi:** serve with `python3 tools/serve.py` (it listens on every network), then open
  `http://<your Mac's IP>:5240/` on the phone. Find the IP with
  `ipconfig getifaddr en0`. Guest networks usually block this.
- **Any network (public link, anyone with it can see the site while it runs):**
  ```bash
  brew install cloudflared
  cloudflared tunnel --url http://localhost:5240
  ```
  Open the printed `https://….trycloudflare.com` address. Stop it with Ctrl+C.

### 2026-12-01 Layout shift
- Checked every page on a slow connection (Chrome's Fast 3G, cache off) at phone and desktop widths, scrolling through and clicking the main flows; all pages but home now record no layout shift.
- **Pictures in pieces** carry their width and height (every `<img>` in `articles/`), so their space is held before they load.
- **Fonts:** while Items Text loads, Georgia stands in at its measured width and line ("Items Text Fallback", `size-adjust` 93.5%, ascent 108%, descent 20.3%, line gap 22.5%), and both text fonts are preloaded in `grid.html`.
- **Writing's quote card** keeps room for three lines of quote, so its source line stays put.
- **The fold on phones:** where the page can't scroll up far enough to hold the first piece of work still, it glides into place (`fold()`, after the next frame's layout).
- **An index of Artifacts** (end of Worldbuilding Through Artifacts): name, maker, link and year, oldest first (`.artifact-index`).
- Before/after videos: `~/Documents/Native Files/layout-shift/`.

### 2026-12-01 Worldbuilding Through Artifacts, source notes, phone articles
- **New piece:** "Worldbuilding Through Artifacts" by Jihad & Tahreem (December 1, 2026), at `/writing/worldbuilding-through-artifacts` (`articles/worldbuilding-through-artifacts.html`, first in the Writing list). Its motion (`assets/writing/banner-worldbuilding-through-artifacts.mp4`, the original file) sits above the title: a banner marked `article-banner-top` is lifted out of the text into `.wr-top`, and a WebGL pass redraws each frame in the page's colours (ground = page, drawing = text colour, following light and dark), the video playing muted and looping beneath; without WebGL a CSS blend stands in. It starts itself (`playQuiet`, retried on the first touch, scroll or key) with no play button. Tweets are the screenshots sent, each linking to its post; the Soft Services and @fal.folio pictures sit as pairs (`.article-pair`), Brie credited in a caption.
- **Source notes (every piece):** a link with `data-note` gets a small raised number after it (`.wr-fn`, numbered in reading order when the piece loads; a picture's link carries the number on its note only). Pointing at the link or number on a wide screen sets the note in the right margin, level with the line (`.wr-note`); on phones and narrow windows a tap on the number opens it under its paragraph with a Source link (`.wr-note-in`). Notes so far: this piece (22), A Great Lakes Business (1), The Narrative is the Business (5), The Penalty of Leadership (1). All sources were checked on 2026-12-01.
- **Pieces on phones:** the head centred, as an editorial page: "By <names> on <date>" in one small line (`.wr-by-top`), the title large, its line larger; on wide screens the date sits over the title and the byline under its line. The reading text is larger (1.12rem, open leading) on the title's left edge, section heads large and left.
- **Pictures in pieces** have slightly rounded corners (6px) and reserve their space before loading, so the text doesn't jump.
- **Booking link:** Book a call and the projects banner's "reach out" go to https://cal.com/team/nativeworks.
- **Link previews for pieces:** `tools/build_site.py` writes a page per piece (`dist/writing/<name>.html`, the site's page with that piece's title and preview tags) and puts a rule for each in `_redirects` ahead of `/writing/*`, so a shared link to a piece shows its title and line. A piece with `"share"` (and `"shareAlt"`) in the Writing list shows that picture: Worldbuilding Through Artifacts uses the GameCube photo (`assets/writing/share-worldbuilding-through-artifacts.png`, 990 × 697, lossless from the file sent). Others show the site's card.

### 2026-11-30 Contact card and phone reading
- **Contact:** the page's column is wider (46rem) and Send an inquiry sits in a card (`.ct-card`) with the region pop-up's fill (`--e-card`) and hairline, no glow behind it, its edges on the column's. Wide screens: areas of interest on the left, Name and Company side by side, Email and Notes full width, Submit at the bottom right; phones: one column.
- **Phones, written case studies:** the title opens about a third of the way down (`.lp-essay`, 30svh at the top) instead of under the bar, and a case's pictures clear the bar.
- **Phones, reading text:** about 2.5rem in from each side in the written case studies and on the Writing pages.

### 2026-11-12 Contact page and Subscribe
- **Contact** is a page again, at `/contact` (`contactView()`), laid out as About with Contact's glyph at the top: Email (both addresses), Book a call (https://cal.com/team/nativeworks, `CONTACT_URL`, new tab) and Send an inquiry (`inquiryForm()`, areas in `INQ_AREAS`, ending with Other). The top bar's Contact and the phone's "Find your believers" open it.
- **Inquiries** go to Netlify Forms as the form "inquiry" (the hidden copy at the top of `grid.html` is how Netlify knows its fields; submissions are under Forms in Netlify). If the post fails (as it does on the local server), the visitor's own email opens, written to both addresses, as before.
- **Footer:** Subscribe in place of Inquire. The address goes to the studio's Substack (https://nativestudio.substack.com, `SUBSTACK`, its free sign-up); the seal says Subscribed. If Substack can't be reached, its own sign-up page opens with the address filled in.

### 2026-11-11 social card
- **Link previews:** the animated card is `assets/brand/og/native-og.mp4` (1200 × 630, 5 s, as supplied), made into `native-og.gif` (25 fps, full size) and `native-og.png` (its first frame, the whole card: the tree and "Native is a writing and design studio that helps technology companies find their believers"). The deploy step adds the tags: `og:image` the GIF (places that animate GIFs do; the rest show its first frame), `twitter:image` the PNG (X shows only a still), `og:video` the MP4. The files are referenced at https://native.works/assets/brand/og/….

### 2026-11-11 A Great Lakes Business
- **New piece:** "A Great Lakes Business" by Jihad, from his Google Doc, at `/writing/a-great-lakes-business` (`articles/a-great-lakes-business.html`, first in the Writing list). Its parts are set apart by a short thin rule (`.wr-body hr`); it has no section headings, so the reader shows no section list beside it. The tweet it mentions (Masha Bucher, November 8, 2026) is set as a quote in the site's type, not a screenshot (`blockquote.tweet`).

### 2026-11-11 new opening copy
- **Opening and About:** new copy in `LINES` (the same seven stops: the two forms still come in under "Our work takes two forms."; the last is now "Philosophy is the final moat. We help you bring that philosophy to life."). About reads it as three paragraphs (sentences 1–2, 3–5, 6–7). A word between asterisks in `LINES` is set in italics (*should*), written in with the rest.
- **Over the case studies:** once the sentences are done and the first row of work comes up, the line held at the top changes from the last sentence to the first ("Native is a writing & design studio…", `heroKey()` with `workDone` in `rise()`), and stays through the case studies.

### 2026-11-11 case studies, one system
- **Every case on the home page** is a visual, its mark, and at most one line. A picture is held whole in a square frame; a written case shows its quote alone (no essay title, no Read, no tagline). Every case shows its mark at one size with its name under it (`caseText()`, `essaySnap()` and the `st-item` markup in `grid.js`; the last block of `grid.css`). The Index list (and phones) follows the same rule: mark and name, then the quote or the line, then View.

## Deploying (native.works)

native.works runs on the Cloudflare Worker `native-works` in the `jihad@ntv.studio` account. GitHub Actions publishes this repository's `main` branch through `.github/workflows/deploy.yml`. Every push to `main` deploys, regardless of its commit author; there is no contributor allowlist or approval step. Build or deployment failures leave the previous successful version live. A manual run is also available from the repository's Actions tab.

The workflow uses the encrypted repository secret `CLOUDFLARE_API_TOKEN`, restricted to deploying the `native-works` Worker. It has read access to repository contents and does not deploy pull requests or other branches to production.

The deployment command is `npx wrangler deploy`. Wrangler runs `python3 tools/build_site.py dist` (configured in `wrangler.jsonc`), then uploads `dist/`. Install the pinned tooling with `npm ci`; `npm run deploy` uses the same configuration locally. Clean URLs use `_redirects`, with Cloudflare's automatic HTML handling disabled so article rewrites retain their titles and share cards.

The previous Netlify project `native-studio` remains available because inquiries still use its existing form inbox. `tools/cloudflare-worker.js` forwards only POST requests to `/` to that project; Cloudflare serves the website's pages and files. Substack subscriptions and the Cal.com calendar retain their existing integrations.

`tools/build_site.py` copies only the site's files (`grid.html`, `grid.css`, `grid.js`, `styles.css`, `article.js`, `_redirects`, `favicon.ico`, `articles/`, `assets/`), makes an `index.html` copy of `grid.html`, and on both removes `noindex` and adds Google Analytics and the link-preview tags. The preview title is "NATIVE - A Creative Studio for Technology Founders"; the description is the site's first line, read from `LINES[0]` in `grid.js`; the card is `assets/brand/og/`. Run it yourself to see what will be published: `python3 tools/build_site.py` (writes `dist/`, which git ignores). Add any new top-level file the site needs to `FILES` there.

## The files that matter

| File | What it is |
| --- | --- |
| `grid.html` | The page. Holds the **case studies** (`<script id="work">`, JSON) and the **Writing list** (`<script id="writing">`, JSON). |
| `grid.js` | Everything that moves: the opening sentences, glyphs, case studies, pages, menu, location glyphs, clients. |
| `grid.css` | All styling. Later rules deliberately override earlier ones; the newest decisions are near the bottom. |
| `articles/*.html`, `styles.css`, `article.js` | The text of each Writing piece. `grid.js` reads each one's body into the site's reader, which shows it at `/writing/<name>` (for example `/writing/the-age-of-agency`). A visit to one of these files goes to that address. |
| `_redirects` | Netlify: `/about`, `/writing` and `/writing/<name>` open `grid.html` on that page; older addresses (`/the-age-of-agency`, `/writing-the-age-of-agency.html`, `/writing.html`, `/work`) lead to the new ones. |
| `tools/serve.py` | The local server, which opens those addresses as Netlify does: `python3 tools/serve.py` (port 5240). |
| `assets/` | Images, logos, fonts, `places.json`. |
| `tools/` | Build and check scripts (below). |

This folder holds only the current version; older versions were removed on 2026-11-05.

## Where to change things

All in `grid.js` unless noted.

- **Opening sentences:** `LINES` near the top. The About page shows the same sentences in three paragraphs, set from the left in a narrow column.
  - **Skip** sits along the bottom while they play and goes straight to the work.
  - **The arrows** just above Skip go to the sentence before and the next one without scrolling (`.lp-stepper` in `grid.js`); down from the last sentence goes on to the work.
  - Once the work is reached (or skipped to), the sentences **fold away** (`fold()` in `grid.js`): scrolling back up stops at the work, with the first sentence and a "Read from the start" link above it (`unfold()`). The fold holds the first piece of work exactly where it was on screen, and the tree and first sentence above it fade in. Skip and its arrows leave before the first piece of work comes up under them (`workIn`).
  - **Case study pictures** fade in as each one loads instead of popping in (`.in`, set in `grid.js`).
- **Case studies:** on the home page in three columns from the same top: each picture centred in its column, under it the company's logo (for the picture cases), its name on a line of its own and the description under that, the written ones as their covers, with no card or border, the mark, line and title glowing softly and a Read at the foot (`st-cols` in `grid.js`; on a phone, the index). The `work` JSON in `grid.html`. Each entry has `slug`, `name`, `line`, `pics` (`src`, `w`, `h`, `alt`), and optionally `url` and `urlLabel`. `"hidden": true` hides one (Behold is hidden).
  - Cover picture on the home page: `COVER` (the index into `pics`).
  - Case colours, only used with `#bg=change`: `CASE_COLOURS`.
  - Written (essay) case studies: `ESSAYS`, keyed by slug. Their square on the home page is set as a cover in the case's own dark colour (`CASE_COLOURS`): its mark at the head, a line pulled from the piece large in the middle (written in letter by letter as the case comes into view), its title at the foot. The lines are `QUOTES`, keyed by slug (Falcon, Fuser, AIVC, Basis); the index rows show the same line. Body items are paragraphs (strings, may contain links), `{h: 'Heading'}`, or `{img: [{src, w, h}], cap: 'Caption'}`.
- **Logos:** `MARKS` maps a slug to a file in `assets/clients/`. `CLIENTS` is the list shown in Clients & Collaborations (home and About), in order.
- **Clients & Collaborations layout:** `SCATTER`, one `[x, y, phoneX, phoneY]` per place, in percent. On a wide screen the logos sit three, four, three across the middle, a little below the title, with their names under them. On a phone the logos are scattered over about one screen (`.lp-scattered` in the last rules of `grid.css`).
- **Team, services, locations:** `TEAM`, `SERVICES`, `PLACES_AT`.
- **Location card:** set in the title face (`--font-title`), like the nav and the opening.
- **Media page:** off for now. Media in the nav is not a link: "Coming soon" appears underneath it when pointed at (wide screens) and sits underneath it in the phone menu; `#page=media` goes home. The page itself (`MEDIA`, one `[title, note]` per item, `mediaView`) is kept for when it returns.
- **Writing page (the reading room):** the title at the left with its line beside it; under them, a stage at the left held still while the list scrolls (a very thin bar of the page's own, `.wr-bar`, beside the list shows how far it scrolls), and the pieces as a close list of titles at the right (`writingList` / `readingRoom` in `grid.js`). Pointing at a piece puts its pulled line (`quote` in the `writing` JSON in `grid.html`, word for word) on the stage, written in letter by letter, under a glyph, larger and at the top middle of the stage, that turns as the line writes in. The glyphs are the plants, creatures and earth the visitor's place has made its inks, pens and pages from, always drawn as they grow, never as the made thing (`WRITING_GLYPHS` in `grid.js`, three or four per region, drawn beside the plants): birch bark, black walnut and goose feathers by the Great Lakes, paper mulberry, pine and bamboo in East Asia, cotton and cochineal in South America, kauri, harakeke and an albatross feather in New Zealand, cottongrass, the walrus and lichen in the far north, and so on; a feather, giant reed, paper mulberry and papyrus before the place is known. A piece is picked only when the pointer moves and rests on it, so the list shifting as an entry opens doesn't pick the next one. The list scrolls in its own box, as tall as the card, so the card holds still; the piece at the top of the list is the one on the card, and at the list's end the page carries on. The card is only a thin border, and the list has a faint line above and below where its scrolling begins and ends. Left alone, the room turns through the pieces by itself every seven seconds. The piece pointed at shows its line (`dek`) and who wrote it. On a phone it is a simple index: under the title and its line, each piece with its own glyph above it (morphing in from the tree as it comes into view), its title, then who wrote it and when, a thin line between.
- **About:** the column of sentences is set square (justified) under the centred tree and title; below it, Writing and Design side by side under Services, the two places in one row and the two addresses in one row, on the same two columns (on a phone in a smaller size and a narrower column); the email addresses under Inquiries are `INQUIRIES`; all its text one size, and every section the width of the opening sentences.
- **Top bar (wide screens):** the tree (about the size of a capital letter, the link home), Work, About, the sun/moon, Writing, Media and Contact sit in one row, evenly spaced.
- **Opened case:** closed with the crossed glyph at the top right (drawn with `stem` into the `--x-g` mask).
- **Dark mode:** the button at the top, just before the place and time (`.lp-mid`): a sun in light mode, a crescent moon in dark. Dark turns the palette round (`darkOf` in `grid.js`): the ground becomes a deep navy (`DARK_GROUND`, #0d1120, also the header's colour), the ink becomes the paper, Trusted by goes light with dark logos, and the glyphs glow a little (`.dark` rules at the end of `grid.css`). Light is the default; the choice is kept in `native-mode`.
- **Footer glyph:** inked like the word beside it, solid in its colour and printed through the same speckle (`--fleck`). set in the room before the word "Native", as far from the page's margin as from the N, sitting on the word's line. Once the place is known, the glyph at the foot cycles through its plants and creatures; each one's name is written in, in one place centred above it, as the glyph changes. Clicked, it opens its specimen card: the glyph large in the wordmark's ink, then its family, scientific name, common name and (where one is known) local name in a row, and its field description, written as a botanist or naturalist would know the species (`SPECIMEN_DESC`, all 180), falling back to its note (`openSpecimen`; data in `SPECIMEN`, `SPECIMEN_SCI`, `SPECIMEN_LOCAL`). The word "Native" beside it is printed in the same flecked ink (`--fleck`).
- **Clients & Collaborations:** the logos section on the home page and About (`CLIENTS`). The way in and out of it is a soft blend from the paper to the dark over a screen each way.
- **Images** keep the page's tint until pointed at; on a phone (no hover), each shows its true colour while it is in view (`watchTrueColour`); on the home page, in opened cases and in the written case studies.
- **Top bar:** one straight row: the tree at the left (turning through the visitor's native glyphs), Work and About as a pair, the sun with the place and time in the middle, Writing and Media as a pair (Contact is out for now). On a phone, the sun, place and time sit in the top left corner and the tree only in the menu (turning through the native glyphs), where Work, About, Writing, Media and Contact are centred and the same distance apart; a small underline under an item when it is pointed at; a veil of the paper with one thin line under it, which draws in from the left as the page is scrolled (`readLine`), easing frame by frame; Scroll and Index sit on a small card.
- **Glyphs native to where you are (the card):** it opens three seconds after a first visit; if the visitor says no, "Location" stays in the top bar where the place would be, and clicking it asks again.
- **Inquire (testing):** a short project form above the footer logo (`.lp-inq`): four areas to choose from (`INQ_AREAS`, grouped from `SERVICES`: Narrative & Positioning, Annual Reports & Publications, Brand Identity, Websites), then Name, Company, Email and Notes as single lines. Submit (the region's fish) checks the email, then opens the visitor's own email app with a message to everyone in `INQUIRIES`, the choices and details written out. No marketing sign-up.
- **Colours (Glacier palette, the default since 2026-11-06):**
  - Icy lavender paper `#e7eaf3`, cool near-black glyphs `#0a0d12` and text `#0c0e11`, soft lines in deep slate `#3a4353`.
  - Trusted by sits on a near-black `#0c1116` with pale lavender logos; the glow round the glyphs is a lavender grey.
  - `STILL_BG`, `INK`, `INK_SOFT`, `GLYPH_GREEN` (the glyph ink, whatever its name) and `CREAM` in `grid.js` hold the first-paint values; the first entry of `PALETTES` is the default.
  - Every colour is a CSS variable (`--e-paper`, `--e-ink`, `--e-glyph`, `--e-clay`, `--e-haze` and so on, at the bottom of `grid.css`), so a palette is one set of values.
  - **Palette explorer:** open `grid.html?palettes`. A panel at the bottom left lists twelve earthy palettes (`PALETTES` in `grid.js`, none green); click one to see it live. "Shuffle an earthy one" makes a new one from warm reds, rusts, browns and ochres. The colour pickers adjust paper, text, glyphs, Trusted by and haze. "Copy values" copies the CSS variables to paste into `grid.css`. Palettes ending in `1` in `PALETTES` (the Copper ones) cast the glyphs in bronze like the copper Native logo: bevelled edges lit from the upper left, a dark rim and a cast grain (`castBronze` / `COPPER` in `grid.js`); "Copper glyphs on or off" adds it to any palette. Other palettes come from the references sent in: Glacier 2 and Glacier 2, light (the blue colour field), Field (oxblood, green ground, light; from the red and green colour field), Envelope, Trainer, Riso navy, Glacier, Tile & towel and Moth. Glaze (from the tiles: orange rim, speckled blue-grey, plum pools) and Wing (from the mourning cloak: butter edge, black band dotted blue, maroon body) are glyph finishes like copper, with their own palettes and buttons. **Text is always worked out from the accent** (`inkFromAccent`): a deep shade of the glyph colour on light grounds, a pale tint on dark ones. The last seven of the earlier set (Night & ember, Ink & bone, Midnight riso, Plum night & rose, Oxblood & butter, Charcoal & coral, Umber & gold) turn it round: a very dark ground with light text and bright glyphs. The choice is remembered in that browser (`native-palette`); clear it with `localStorage.removeItem('native-palette')` in the console.

## Glyphs

The morphing shapes are drawn in code on a 100×100 square. They are in `EMBLEMS` (the site's own) and `PLANTS` (native plants), all in `grid.js`. Each is turned into a distance field so any two can morph into each other.

- **Drawing helpers:** `blob` (soft oval), `leaf` (brush-drawn leaf), `stem` (pen stroke that swells and ends in a teardrop), `cut` (erase), `petal`.
- **Ink texture:** a speckle that travels with the shape. It is in `drawMorph` and `drawMorphHi`.
- **Phone menu glyph:** cycles through `reeds`, `twigs`, `pods`, `flatStones`, `ripples` and `willow`.

### Glyphs native to where the visitor is

1. Two seconds after a first visit (and any time the place and time at the top are clicked), a card asks "See glyphs native to where you are".
2. If the visitor allows it, the site reads only the device's **time zone**. It does not use the browser's location permission, and nothing is sent anywhere.
3. `assets/places.json` maps every time zone name to a country and a region.
4. `REGIONS` gives each region ten glyphs: seven plants, a fish and two other creatures (every region drawn as its true species, with the field marks a naturalist would know them by, each with its name in `NAMES` and a line with its Latin name in `NOTES`; the region's fish is also the Send button) (the fish are drawn with `fish()`, the creatures beside them in `PLANTS`). The answer is kept in the visitor's browser (`native-place-3`).

To rebuild `places.json` (it checks that every ISO country has a region):

```bash
python3 tools/build_places.py
```

`glyphs-by-country.pdf` shows every country's seven glyphs.

## Texture explorer (not part of the site)

`explore/` holds a tool for trying faint textures behind the pages (cyanotype prints, handmade paper, herbarium sheet, topographic lines, roots, woven pattern, pollen drift). Open http://localhost:5240/explore/textures.html (or `grid.html?textures`). It is kept out of the git repository (`.gitignore`); the site itself shows no texture.

## Address-bar switches (for comparing)

| Add to the URL | Effect |
| --- | --- |
| `?place=eastAsia` (any region key) | Preview a region's glyphs |
| `?place=ask` | Show the location card again |
| `#bg=change` | Bring back the background that changes colour per case |
| `#work=index` | Show the work as an index (always the case on phones) |
| `#sel=hf0` (any slug) | Open on a case study |
| `#page=about` / `writing` / `contact` | Open a page |
| `?palettes` | Open the earthy palette explorer |
| `#work=float` | Bring back the old view of the work, one case at a time |
| `#tool=1` | Show the old colour-picker panel |

## Checking for bugs

Needs Node 22+ and Google Chrome, with the site served on port 5240.

```bash
node tools/check/sweep.mjs 1400 860      # desktop: every page, case and view; prints ERRORS n
```

```bash
node tools/check/sweep.mjs 390 844 1     # phone
```

```bash
node tools/check/flows.mjs 390 844 1     # phone: card, menu, View, gallery, essays, About
```

`shot.mjs`, `shotm.mjs` (phone) and `shotfull.mjs` take screenshots; `grab-full.mjs` captures a whole live web page.

## House rules for this site

- **Images are never re-compressed or downscaled.** Convert to lossless WebP (`cwebp -lossless -exact`) or copy as is.
- **Don't invent copy.** Text comes from the studio. The location card's wording and the region names were written while building and are fine to change.
- **Avoid:** tags/pills, italics, bordered boxes, dividers between items, numbering, opacity shades of one colour, code-like breadcrumbs, periods at the end of titles, negative letter-spacing.
- **Phone:** one text size (0.95rem) and one title size (1.35rem) everywhere.

## Before launch

- **Fonts:** `assets/fonts/ItemsTextTrial-Regular.otf` and `EdictTextTrial-Regular.otf` are **trial** fonts. Buy licences, or swap them, before the site goes public.
- **Contact:** see "Contact page and Subscribe" (2026-11-12).
- **Copy marked "to come":** none in Team (Jihad's belief written in, 2026-11-09). Tahreem's belief rewritten 2026-11-11: two paragraphs and three questions, a line each.
- **The Behold case** is hidden until it's ready.
- **Writing pieces** reproduce articles. Make sure each one's rights are cleared.
- **Hosting:** native.works deploys from `main` on Netlify (see Deploying, above). Another static host works too: publish what `tools/build_site.py` writes. native.works is on Netlify. **Addresses:** the page is the path (`/`, `/about`, `/writing`, `/writing/<name>`, kept by `writeURL()` in `grid.js`, with Back and Forward between pages); a setting that differs from its default follows a `#` (for example `#sel=hf0`); an older `#page=` link still opens its page. Another host needs the same three rewrites to `grid.html` as `_redirects`. `grid.html` has `<base href="/">`, so the site must sit at the top of its domain.

### 2026-11-09 changes
- **Writing glyphs:** the older simple Writing glyphs redrawn as exact species with their field marks (paper birch, black walnut, Canada goose and albatross feathers, giant reed, paper mulberry, papyrus, western hemlock, soap plant, red abalone, Ficus cotinifolia, cochineal on nopal, jagua, achiote, sea grape, Sea Island cotton, flax, beech, cuttlefish, gum arabic acacia, palmyra palm, candlenut, kauri, cottongrass, indigo, honeycomb, common reed, Masson's pine, ostrich egg, walrus, ochre, messmate stringybark, grass tree, toromiro, cudbear lichen); New Zealand uses the detailed harakeke. Helpers: `tleaf`, `wcone`, `wfeather`, `wumbel`.
- **Dark and light:** glyphs are always light in dark mode and dark in light mode. `ink()` reads the colour `--text` is fading to (not the mid-fade colour), the client logos on the home page sit on the page's own ground (no band of another colour) and use the same ink, and the top bar no longer turns over them. Checked by switching modes on every page, web and phone.
- **Writing page (web):** the title, line, card and list held in the middle of the screen.
- **Index (web):** logos in one larger box, centred on one column, sized by eye (`markH`) so square marks and wordmarks read the same size; choosing Index morphs them in.
- **Footer:** the studio's line above Inquire; no fonts line (removed 2026-11-11).
- **Location card and specimen card (phone):** a swipe inside them scrolls the card, not the opening behind it (`inPanel`), so the card of glyphs can be scrolled down to Continue.
- **Footer line:** the studio's line runs the footer's full width, just above Inquire.
- **Client band:** back in light mode (the page shades into the dark band, logos cream over it, the top bar glowing over it); dark mode has no band, logos in the page's light ink.
- **Footer on every page:** About, Writing, articles and Contact carry the footer (`footerHTML()`; Contact without the email line, its page being the form). The studio's line is out of the footer; the fonts line is centred directly under the wordmark. The name over the footer glyph opens the specimen card too, and has no glow.
- **About, Team:** names and titles a touch heavier, like a medium (`.ab-who`, a slight stroke; Items Text is loaded in Regular only).
- **Media:** "Coming soon" in italics (an asked-for exception), just under Media in the phone menu.
- **Contrast:** the phone menu opened over the client band keeps its own ground; the Scroll / Index switch on the page's ground with its words in --soft / --text. Checked across every page, both modes, phone and web.
- **Phone footer:** Inquire and its line closer to the wordmark.
- **Phone Writing index:** the list fills the page column, so each card's lines reach the same margin on both sides and the cards sit centred.
- **Open case on a phone:** a Back link at its foot, and a tap anywhere but its pictures, words and links goes back too.
- **Contact:** a link to Jihad's booking page, https://cal.com/jihadesmail (`CONTACT_URL`), opening in a new tab; there is no Contact page any more (`#page=contact` goes there too). The footer keeps its one-line email.
- **Arrows above Skip (Jihad's stepper):** drawn as glyphs, the leaf of broadleaf arrowhead (Sagittaria latifolia), up and turned down, speckled like the other glyphs, worn as a mask in the button's colour (`arrowLeaf`).
- **Footer glyph:** each glyph, once settled, is slid so the foot of its ink meets the foot of the wordmark (`--sit`, set from the canvas's lowest ink).
- **Footer glyph, steady:** the canvas never moves; each frame its ink is shifted within it so its foot stays on the wordmark's foot through every change (`cv.afterDraw` in the footer, called by `cycleGlyph` after each draw). Replaces the slide.
- **X:** the X logo links to https://x.com/nativestudio_ (`X_URL`), at the right of the footer's last row (fonts in the middle) and under Contact in the phone menu.
- **Find your believers (phone):** a bordered rectangle the width of the screen at the bottom, shown on the home page only once the opening is passed or skipped (on other pages once the visitor scrolls), linking to `CONTACT_URL`; hidden while the menu, a case or a card is open; cream over the dark client band.
- **Clients (phone):** dispersed in four staggered rows of 3, 2, 3, 2, evenly spaced inside the screen (`SCATTER`'s phone positions).
- **Phone glyphs:** no glow filter on any canvas on phones, in either mode (iPhone Safari can leave a filtered canvas blank, such as the tree at the top).
- **Footer glyph name (phone):** a little smaller.
- **Opening:** seven stops; the last is "We believe that philosophy is the final moat. Our goal is to help you bring that philosophy to life, and help your believers find you." ("Our goal is to help you find your believers." is gone, from About's last paragraph too). Replaced 2026-11-11 (below).
- **Footer glyph:** its lowest ink found each frame from thin strips at the bottom of the canvas, the canvas set by a transform so the foot stays on the wordmark (no pixels redrawn, smooth on phones).
- **Client logos:** each slot held by its top so a longer name grows down; phones keep room for three lines.
- **Phone footer:** room under it for "Find your believers", which stays on to the very bottom.
- **Loading:** grid.html sets the visitor's light or dark mode and the Glacier colours in its head, before anything is drawn, so a slow load shows the right ground from the first frame (no white, black or green, no fade into the palette); the colour tool panel starts hidden.
- **Footer glyph:** set in one place (placed once, so where most glyphs end meets the wordmark's foot); it never moves as the glyphs change.
- **Find your believers (phone):** steps away once the footer comes into view; the X logo is only in the phone menu.
- **Light / dark switch:** instant and whole-page (`mode-snap` holds the colour fades off for the moment of the change); a return visit's dark mode is set as a class only, so switching back to light clears it everywhere at once.
- **Client band:** in both modes (light: the page shades into a dark band, cream logos; dark: into a light band, dark logos).
- **Find your believers (phone):** filled in the contrasting colour of where it sits (dark on light ground, light on dark, the band included).
- **About:** the client logos a little further below their title.
- **Written cases:** text still to come waits faintly in place (20% of the text colour) and fills in as it is reached.
- **Opening:** letters write in a little quicker (11ms apart, 0.75s each). Footer glyph names a touch smaller. Skip hides while a case or the menu is open.
- **Top bar over the client band:** its ground mixes toward the band by exactly as much as the page under it (`--band`, from the scroll in `rise()`), and its words turn at the midpoint, with no fade, so it keeps pace with the page.
- **Titles:** on a phone, each main title (articles, written cases) a step larger than its section headings and lines (24 / 19.5 / 14.4px); the Writing card's title above its byline.
- **Clients (phone):** a loose scatter in four bands, each logo a little off the line, slightly smaller (23vw).
- **Footer glyph morph:** drawn at a size matched to how large it shows and the screen's sharpness (not the full 728px), so it morphs at a steady 60fps on a phone.
- **Phone menu:** everything a little higher.
- **Location card, Allow:** the region's glyphs are worked out while the question is on screen, so the tap answers at once. The question fades out (0.35s), the card eases in and out to the list's size over 0.9s with the list held at its final width (nothing rewraps), then the title, each glyph forming with its name (80ms apart) and Continue come in. The rest of the page takes the new glyphs after the card has finished moving.
- **Choosing a region:** the time zone can't tell some places apart (Seattle shares California's), so once Allow is pressed the glyph card offers **Choose a different region** beside Continue (the first card is Allow and No thanks only). The list is every region by name in two columns, the current one marked; picking one shows its glyphs and is kept (`native-place-3`, with `name`). Clicking the place in the top bar opens the card again.
- **The projects banner:** a thin bar above the top bar, "Five projects we’d love to start" (`.lp-banner`, `--bnr` tall; the top bar sits under it). The bar is Glacier 2 blue (`#2f4a92`) with chalk-white words (`#e6e9f4`), the same in light and dark. Clicked, a panel in the site’s ink slides down from under it (`.lp-projects`, 0.9s, eased out): the five projects (`PROJECTS` in `grid.js`), "…if any of these resonate, reach out!" (the booking link), a small Inquire field (sent as an inquiry, noted as from the banner) and Close. The banner again, Escape or a click outside also close it; the page behind holds still while it is open. Set in the landing text’s font (Times New Roman).
- **Region list:** fades in sooner after "Choose a different region", so the card is never empty as it changes.
- **Region names by country:** a region that spans several parts of the world is named for the visitor's part (`PART_NAMES`): the European region reads Northern Europe (Nordic and Baltic), Western Europe (Britain, Ireland, France, the Low Countries, Germany) or Central and Eastern Europe, with the same glyphs; the list offers each name.
- **Phones, smoothness:** glyph shapes are worked out the first time each is drawn, the rest one at a time in idle moments (`fields` is a Proxy over `fieldStore`, `ensureFields` queues); client and work logos are traced one at a time in idle moments, and one far down the page is drawn when it comes near; the nav glyphs are saved with `toBlob` in the background. The clients band fades over 58vh each way on phones, not a full screen (`--fade`, matched in `rise()`). Skip and the intro arrows are hidden (visibility) when not showing.
- **Case study pictures:** each is decoded before it fades in, and those after the third in a row load only as they near the view (`loading="lazy"`).
- **`?promo` (preview only):** a film of the location feature for posting (the tree becomes a white trillium, the camera pulls back to a region's ten tiles under "Glyphs native to …", the tiles turn region by region through eight regions, then back to the tree and the wordmark); `?promo=record` with `window.promoFrame(t)` steps it for recording. The marketing films are in ~/Documents/Native Files/marketing.
- **Footer:** its top fades from clear into its ground, so it melts into whatever page sits above it; "Inquire" and "Send" share one line above the email line (`.lp-ask-top`), the fish at the line's end.
- **Article navigation:** long section labels shortened to their opening words in the nav only (Apps Like Songs, The Age of Agency); the headings in the articles keep their full titles. The banner photo is out of A Philosophy of Business.
- **Work (web):** an uneven last row of cases is set on its own line, centred under the three columns (`.st-tail`).
- **Writing (web):** the description sits close under the title.
- **Footer:** "Send" back over the fish, close to it; "Inquire" at the left above the line.
- **Dark mode:** the tree above the opening line (once it has folded away) redraws in the new colours when the mode changes.
- **`?promo=b` (preview only):** a second film, a field guide: the location pop-up and Allow, then one glyph at a time with its common and Latin names, three from each of six regions, the region's ten in a strip. Both films end on the tree.
- **Footer glyph name (web):** a little higher, clear of the tallest glyphs.
- **`?promo=c` (preview only):** a third film, quiet: a tall page, one glyph changing slowly from the tree through two of each of six regions' species and back; halfway the camera pulls back to the whole sheet of every region's ten, then goes back in; the region's name alone at the top.
- **`?promo=c&look=blue` (preview only):** the quiet film for X: square, dark blue ink on white, the region's name large in Items Text under the glyph, quicker, ending on the pull-back to every region.
- **`?promo=d` to `?promo=k` (preview only):** more films: d where are you, e a specimen (&species=), f the tree becomes everything, g a pull quote (&n=; &items=1 in Items Text, centred, the glyph morphing out of the tree), h the opening, i the opening with morphing glyphs, j the link preview (&v=1 to &v=4: glyphs; glyphs and work; the tree alone; the footer lockup), k the opening lines as cards, six glyphs of a region each (&card=n for a still). &dark=1 draws any of d to k in dark mode.
- **Preview settings and clean addresses:** the address's `?query` is kept as the page opens (`SEARCH`), since the clean addresses rewrite the address bar without it.
- **Glyph switching:** every glyph drawn once and left (trees, marks, place glyphs, cards) remembers how it was drawn and is redrawn at once when the mode changes, its colour swapped for the new mode's (`lastDraw`, `redrawAll`), so nothing keeps the old mode's ink anywhere.
- **Exporting glyphs (preview only):** `?fields` gives `window.nativeDrawHi(name, size)` (a glyph from its own strokes, any size) and `window.nativeField(name)`; `?glyphsheet=…&glyphsize=` draws a sheet larger.
- **Headings:** article section headings in one Title Case style (Is capitalised, short words such as for lower case), in the articles and their navigation. On a phone every page's main title is one size (24px).
- **Location card, Allow:** one 650ms motion; the place table is fetched when the card appears, the question fades over the top as the card grows to the list's size, and the list comes in.
