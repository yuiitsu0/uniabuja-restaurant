<!--
  TODO: replace every "your-username/uni-cuisine" with your real GitHub
  repository path. The same placeholder is used in the footer link of
  index.html and view-menu.html.
-->

<div align="center">

  <img src="./assets/images/logo.svg" width="240" alt="Uni-Cuisine logo" />

  <h1>Uni-Cuisine</h1>

  <p><strong>A restaurant website rebuilt with semantic HTML — made to be read, navigated and understood by everyone.</strong></p>

  <p><sub>Group 5 · Semantic HTML &amp; Accessibility Project · 2026</sub></p>

</div>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-semantic-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-responsive-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/A11y-screen--reader--ready-4A90E2?style=flat-square" alt="Accessibility" />
  <img src="https://img.shields.io/badge/Responsive-280px--3440px-2EA043?style=flat-square" alt="Responsive" />
  <img src="https://img.shields.io/badge/License-MIT-3DA639?style=flat-square" alt="MIT License" />
</p>

<p align="center">
  <a href="https://github.com/your-username/uni-cuisine">
    <img src="https://img.shields.io/badge/View%20Repository-181717?style=for-the-badge&logo=github&logoColor=white" alt="View the source code on GitHub" />
  </a>
</p>

---

## Contents

- [Overview](#overview)
- [The brief](#the-brief)
- [Divs → semantic elements](#what-changed-divs--semantic-elements)
- [Accessibility at a glance](#accessibility-at-a-glance)
- [Pages](#pages)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Repository](#repository)
- [Group 5](#group-5)
- [Screenshot](#screenshot)
- [Changelog](#changelog)
- [Credits](#credits)
- [License](#license)

---

## Overview

**Uni-Cuisine** is a fully responsive Nigerian restaurant website built as the
Group 5 project on **semantic HTML and accessibility**.

The starting point was the original Grilli restaurant template. Its markup was
built almost entirely out of `<div>` elements: the header was a `div`, the
navigation was a `div`, every section was a `div`, and the footer was a `div`.
Visually it worked, but assistive technology had no reliable way to tell where
the page begins, where the navigation lives, or which block is the main content.

We rebuilt the markup around real HTML5 landmarks and meaningful elements, then
carried the same approach into a new full menu page. The design language is
unchanged; the structure underneath is now something a screen reader can
announce and a keyboard user can move through.

> **The result:** a page where a screen reader announces the banner, the
> navigation, the main content, each named section and the footer as distinct
> landmarks — instead of one long, unnamed stream of content.

---

## The brief

| Goal | How we approached it |
| --- | --- |
| Replace non-semantic `<div>` markup | Rebuilt the page shell with `header`, `nav`, `main`, `section`, `article`, `aside` and `footer` |
| Help screen readers understand the page | Landmarks, labelled regions, heading hierarchy and descriptive text alternatives |
| Keep the original visual design | Reused the existing CSS components and custom properties |
| Work on every screen | Mobile-first CSS audited from 280px to 3440px wide |
| Keep the site easy to maintain | Small reusable components, plain CSS and vanilla JavaScript — no framework |

---

## What changed: divs → semantic elements

| Before (original structure) | After (this project) | Why it matters |
| --- | --- | --- |
| `<div class="header">` | `<header class="header">` | Creates the **banner** landmark |
| `<div class="navbar">` | `<nav class="navbar" aria-label="Primary">` | Creates the **navigation** landmark |
| `<div class="section">` | `<section aria-labelledby="…">` | Each block becomes a named **region** |
| `<div class="hero">` | `<section class="hero" aria-label="Home">` | The hero is announced by its purpose |
| `<div class="menu-card">` | `<article class="menu-card">` | A dish is a self-contained piece of content |
| `<div class="card-banner">` | `<figure>` + `<img alt="…">` | Image and caption stay together |
| `<div class="testimonial">` | `<blockquote>` + `<figure>` + `<figcaption>` | The quote is exposed as a quote, with attribution |
| `<div class="address">` | `<address>` | Location and contact details are explicit |
| `<div class="price">` | `<data value="…">` | Prices are machine-readable |
| `<div class="date">` | `<time datetime="…">` | Dates are machine-readable |
| `<div class="nav-list">` | `<ul>` / `<li>` | Screen readers announce the list and item count |
| `<div class="footer">` | `<footer class="footer">` | Creates the **contentinfo** landmark |
| `<div class="topbar">` | `<aside class="topbar" aria-label="Contact and hours">` | Secondary contact information is labelled |

**There are no `<div>` elements left in `index.html` or `view-menu.html`.**
Each page is built from landmarks, sections, figures, lists and forms.

---

## Accessibility at a glance

### Landmark map

| Landmark | Element | What a screen reader can do |
| --- | --- | --- |
| Banner | `header.header` | Jump straight to the site header |
| Navigation | `nav.navbar` | Jump to the menu links and hear the label |
| Main | `main > article` | Skip repeated blocks and land in the content |
| Regions | `section[aria-labelledby]` | Navigate section by section (hero, service, menu, reservation…) |
| Complementary | `aside.topbar` | Hear contact details and opening hours separately |
| Content info | `footer.footer` | Reach the footer and its links directly |
| Address | `address` in the topbar, navbar and footer | Hear the location as contact information |
| Time & values | `time[datetime]`, `data[value]` | Receive valid, machine-readable dates and prices |

### Other accessibility work

- **Headings** describe their sections (`h1` for the hero, `h2` for sections,
  `h3` for dish cards) instead of styling-only text.
- **Text alternatives** are provided for content images; decorative shapes and
  icons are hidden from assistive technology with `aria-hidden="true"`.
- **Landmark labels** (`aria-label`, `aria-labelledby`) name the navigation,
  hero, contact bar and every major section.
- **Keyboard support** is preserved with visible `:focus-visible` styles on
  links, buttons and form controls.
- **Reduced motion** is respected: visitors who enable
  `prefers-reduced-motion` get the slider, preloader and decorative animation
  turned off.
- **Responsive text** scales from 280px phones to 3440px monitors without
  horizontal scrolling.

---

## Pages

| Page | What is on it |
| --- | --- |
| [`index.html`](./index.html) | Hero slider, service highlights, story, special dish, menu preview, testimonials, reservation form, events and footer |
| [`view-menu.html`](./view-menu.html) | Full menu with Breakfast, Appetizers, Main Dishes and Drinks, category jump links and a booking call to action |

Every “View Menu”, “View Our Menu” and “View All Menu” button on the home page
opens the menu page, and the service cards deep-link to their category.

---

## Features

- Semantic, screen-reader-friendly HTML5 landmarks on both pages
- Fully responsive layout, audited from 280px to 3440px
- A dedicated menu page with 18 dishes and category anchors
- Auto-advancing hero slider with manual previous/next controls
- Reservation form and newsletter subscription form
- Accessible contact details using `address`, `time` and `data`
- Preloader, back-to-top button and scroll-aware header
- Reduced-motion support and visible keyboard focus styles
- No frameworks, no build step and no dependencies to install

---

## Tech stack

| Layer | Tools |
| --- | --- |
| Markup | HTML5 semantic landmarks and elements |
| Styling | CSS3 — custom properties, mobile-first media queries, Grid and Flexbox |
| Behaviour | Vanilla JavaScript (ES6) |
| Icons | [Ionicons](https://ionic.io/ionicons) 5.5.2 |
| Fonts | [DM Sans and Forum](https://fonts.google.com/) via Google Fonts |

---

## Project structure

```text
uni-cuisine/
├── index.html                  # Home page
├── view-menu.html              # Full menu page
├── index.txt                   # Home page content and link reference
├── view-menu.txt               # Menu page content and link reference
├── style-guide.md              # Design tokens, breakpoints and components
├── README.md
├── LICENSE
├── favicon.svg
├── assets/
│   ├── css/
│   │   └── style.css           # All styling and responsive rules
│   ├── js/
│   │   └── script.js           # Slider, navigation, header and parallax
│   └── images/                 # Logo, food photography and decorative shapes
└── readme-images/
    └── desktop.png
```

---

## Getting started

No package manager or build step is required.

```bash
# 1. Clone the repository
git clone https://github.com/your-username/uni-cuisine.git

# 2. Enter the project folder
cd uni-cuisine
```

Then open **`index.html`** in your browser.

For the best local experience you can also serve the folder:

```bash
# Python 3
python -m http.server 8000
```

and visit `http://localhost:8000`.

---

## Repository

The complete source code lives on GitHub.

> **[github.com/your-username/uni-cuisine](https://github.com/your-username/uni-cuisine)**

<!--
  Replace "your-username/uni-cuisine" with your GitHub username and repository
  name. The footer credit in index.html and view-menu.html uses the same
  placeholder URL.
-->

| Link | Where to update it |
| --- | --- |
| Repository | This README (the link above) and the “View Repository” button |
| Footer credit | `index.html` and `view-menu.html` → the `Crafted by Code with Farid` link |

---

## Group 5

| Member | Focus area | GitHub |
| --- | --- | --- |
| _Add member name_ | Semantic structure and landmarks | _@handle_ |
| _Add member name_ | Accessibility review and content alternatives | _@handle_ |
| _Add member name_ | Responsive CSS and menu page | _@handle_ |
| _Add member name_ | JavaScript behaviour and testing | _@handle_ |
| _Add member name_ | Documentation | _@handle_ |

---

## Screenshot

![UniAbuja Restaurant desktop preview](./readme-images/desktop.png)

---

## Changelog

### 13 December 2026

- Refactored the original `<div>`-based markup into semantic HTML5 landmarks.
- Added the accessible full menu page (`view-menu.html`).
- Connected every menu button to the new page, with category deep links.
- Updated all contact addresses from Lagos to **Abuja**.
- Updated event dates and the footer copyright to **2026**.
- Changed the footer credit to **Code with Farid**.

---

## Credits

- Original **Grilli** template by [codewithsadee](https://github.com/codewithsadee) — MIT licensed.
- Icons by [Ionicons](https://ionic.io/ionicons).
- Fonts by [Google Fonts](https://fonts.google.com/).
- Semantic refactor, responsive work and the menu page by **Group 5**.
- Footer credit: **Code with Farid**.

---

## License

Released under the [MIT License](./LICENSE).

The original template copyright notice is retained in `LICENSE`; Group 5’s
semantic and content changes are covered by the same permissive terms.

---

<div align="center">

  <sub>Built with care by <strong>Group 5</strong> · Crafted by <a href="https://github.com/your-username">Code with Farid</a></sub>

</div>
