# Essential Stuff

## Html import links

Google font

``` html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Forum&display=swap" rel="stylesheet">
```

Ionicon

``` html
<script type="module" src="https://unpkg.com/ionicons@5.5.2/dist/ionicons/ionicons.esm.js"></script>
<script nomodule src="https://unpkg.com/ionicons@5.5.2/dist/ionicons/ionicons.js"></script>
```

---

## Colors

``` css
--gold-crayola: hsl(38, 61%, 73%);
--quick-silver: hsla(0, 0%, 65%, 1);
--davys-grey: hsla(30, 3%, 34%, 1);
--smoky-black-1: hsla(40, 12%, 5%, 1);
--smoky-black-2: hsla(30, 8%, 5%, 1);
--smoky-black-3: hsla(0, 3%, 7%, 1);
--eerie-black-1: hsla(210, 4%, 9%, 1);
--eerie-black-2: hsla(210, 4%, 11%, 1);
--eerie-black-3: hsla(180, 2%, 8%, 1);
--eerie-black-4: hsla(0, 0%, 13%, 1);
--white: hsla(0, 0%, 100%, 1);
--white-alpha-20: hsla(0, 0%, 100%, 0.2);
--white-alpha-10: hsla(0, 0%, 100%, 0.1);
--black: hsla(0, 0%, 0%, 1);
--black-alpha-80: hsla(0, 0%, 0%, 0.8);
--black-alpha-15: hsla(0, 0%, 0%, 0.15);
```

## Gradient color

``` css
--loading-text-gradient: linear-gradient(90deg, transparent 0% 16.66%, var(--smoky-black-3) 33.33% 50%,  transparent 66.66% 75%);
--gradient-1: linear-gradient(to top,hsla(0, 0%, 0%, 0.9),hsla(0, 0%, 0%, 0.7),transparent);
```

## Typography

``` css
--fontFamily-forum: 'Forum', cursive;
--fontFamily-dm_sans: 'DM Sans', sans-serif;

--fontSize-display-1: calc(1.3rem + 6.7vw);
--fontSize-headline-1: calc(2rem + 2.5vw);
--fontSize-headline-2: calc(1.3rem + 2.4vw);
--fontSize-title-1: calc(1.6rem + 1.2vw);
--fontSize-title-2: 2.2rem;
--fontSize-title-3: 2.1rem;
--fontSize-title-4: calc(1.6rem + 1.2vw);
--fontSize-body-1: 2.4rem;
--fontSize-body-2: 1.6rem;
--fontSize-body-3: 1.8rem;
--fontSize-body-4: 1.6rem;
--fontSize-label-1: 1.4rem;
--fontSize-label-2: 1.2rem;

--weight-regular: 400;
--weight-bold: 700;

--lineHeight-1: 1em;
--lineHeight-2: 1.2em;
--lineHeight-3: 1.5em;
--lineHeight-4: 1.6em;
--lineHeight-5: 1.85em;
--lineHeight-6: 1.4em;

--letterSpacing-1: 0.15em;
--letterSpacing-2: 0.4em;
--letterSpacing-3: 0.2em;
--letterSpacing-4: 0.3em;
--letterSpacing-5: 3px;
```

## Spacing

``` css
--section-space: 70px;
```

## Shadow

``` css
--shadow-1: 0px 0px 25px 0px hsla(0, 0%, 0%, 0.25);
```

## Border Radius

``` css
--radius-24: 24px;
--radius-circle: 50%;
```

## Transition

``` css
--transition-1: 250ms ease;
--transition-2: 500ms ease;
--transition-3: 1000ms ease;
```

---

## Responsive / Media Queries

The stylesheet is plain CSS (no framework) and stays **mobile-first**: the base
rules style the phone layout, then `min-width` queries layer on larger layouts.
A few `max-width` / `max-height` queries handle edge cases below and beside the
main breakpoints. A full write-up also sits at the top of `assets/css/style.css`.

### Breakpoint map

| Query | Target | What it changes |
| --- | --- | --- |
| `max-width: 479px` | small phones | preloader wordmark size + tracking so "UNI-CUISINE" fits |
| `max-width: 359px` | very small phones | tighter gutters, button padding, hero button, subtitle tracking |
| `min-width: 575px` | large phones | topbar appears; larger body type and section spacing |
| `min-width: 768px` | tablets | two-column grids, hero arrows, two-column footer |
| `min-width: 992px` | laptops | three-column grids, split dish/reservation layout, fluid topbar |
| `min-width: 1200px` | desktops | desktop nav; container caps at 1200px |
| `min-width: 1400px` | wide desktops | decorative shapes and wider spacing |
| `max-height: 620px` | landscape phones / short windows | hero switches from absolute slider to normal flow |
| `max-height: 620px and max-width: 574px` | landscape phones | reduced hero top padding |
| `prefers-reduced-motion: reduce` | accessibility | animations and transitions effectively off |

### Base rule changes behind the breakpoints

``` css
html { font-size: 62.5%; }            /* was 10px, now respects user text size */
body { min-height: 100vh; }           /* was a stray height: 300vh */
.loaded { overflow-y: auto; overflow-x: hidden; }  /* was deprecated overflow: overlay */
img { max-width: 100%; }              /* artwork can never widen the page */
```

- **Container cap:** content is capped at `1200px` on desktop on purpose. Wider
  monitors keep comfortable line lengths instead of stretching edge to edge.
- **Hero height:** uses `100svh` where supported so mobile browser bars do not
  make the section jump; short viewports fall back to the flow layout above.
- **Topbar:** at `>= 992px` the gaps are fluid and the address truncates with an
  ellipsis, so a larger user font setting cannot force the bar to wrap.
- **Touch/landscape:** the hero slider is clipped by `overflow: hidden` when the
  viewport is short, which is why `max-height: 620px` gives it normal flow.

### Testing checklist

Verified by resizing from **280px to 3440px** wide, including 667x375,
812x375 and 896x414 landscape phones:

1. No horizontal scrollbar at any width (document width equals viewport width).
2. Preloader wordmark never overflows its track on small screens.
3. Hero heading, text and button stay inside the section on short viewports.
4. Topbar stays on one line and does not overlap the header.
5. Footer subscribe button overlaps its input by design (the input reserves
   `padding-inline-end: 205px`), not a layout bug.

---

## Menu Page (`view-menu.html`)

Added **13 Dec 2026**. Every "View Menu", "View Our Menu" and "View All Menu"
button on `index.html` now opens this page (service cards deep-link to the
matching category). The page reuses the template chrome and its menu cards, so
no new framework or component library is involved.

### Page structure

``` html
<aside class="preload">…</aside>
<aside class="topbar">…</aside>
<header class="header">…</header>
<main>
  <section class="page-hero has-bg-image">…</section>
  <section class="section menu" id="breakfast">…</section>
  <section class="section menu" id="appetizers">…</section>
  <section class="section menu" id="mains">…</section>
  <section class="section menu" id="drinks">…</section>
  <section class="section menu menu-cta">…</section>
</main>
<footer class="footer">…</footer>
```

### New CSS classes

``` css
.page-hero {
  position: relative;
  display: grid;
  place-items: center;
  min-height: clamp(480px, 60vh, 640px);
  padding-block: 190px 110px;      /* clears the fixed header */
  overflow: hidden;
  z-index: 1;
}

.page-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: linear-gradient(180deg, var(--black-alpha-80), hsla(40, 12%, 5%, 0.75));
  z-index: -1;
}

.page-hero-nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px 28px;
  margin-block-start: 30px;
}

.menu[id] { scroll-margin-block-start: 150px; }   /* 200px at >= 575px */
```

- `.page-hero` is a compact banner, not a second full-height hero. The photo is
  supplied inline with `has-bg-image`; the gradient overlay keeps the gold and
  white type readable.
- `.page-hero-nav` holds the category jump links and wraps on narrow screens.
- `.menu[id]` gives each category a scroll margin so the fixed header does not
  hide the heading after a jump from the banner or from `index.html`.
- `.menu-cta` limits the closing paragraph to 520px and reuses the existing
  `.menu .btn` centring rule.

### Reused, not duplicated

`.menu`, `.menu-card`, `.title-wrapper`, `.badge`, `.grid-list`, `.img-holder`,
`.img-cover`, `.hover:card`, `.section`, `.container`, `.display-1`,
`.headline-1`, `.title-3`, `.body-2`, `.label-1`, `.label-2`, `.btn`,
`.btn-primary`, `.btn-secondary`, `.btn-text`, the preloader, topbar, header,
footer and back-to-top button all come from the existing stylesheet. The
existing breakpoints (575 / 768 / 992 / 1200 / 1400px) therefore apply to the
new page automatically, including the two-column menu grid and its centre rule.

### Content notes

- 18 dishes across four categories: Breakfast (4), Appetizers (4), Main Dishes
  (6), Drinks (4).
- Prices are stored in `data value` attributes as plain numbers and displayed
  with the naira sign, matching the home page.
- Only the six existing `menu-*.png` images are used; they are reused across
  categories rather than adding new assets.
- `assets/js/script.js` now guards the hero-slider block, because this page has
  no `[data-hero-slider]` nodes; without the guard the missing nodes would throw
  and stop the parallax setup that follows.

### Menu page audit

The page was rendered at **280px to 3440px** wide (including 667x375, 812x375,
896x414 and 1024x600). At every size: no horizontal overflow, all 18 cards
present, the banner clears the fixed header, the category links point at
`#breakfast` / `#appetizers` / `#mains` / `#drinks`, and the script runs without
console errors.
