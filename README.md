<div align="center">

<h1 align="center">
<br>
<a href="https://klg-digital.ch">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="images/KLG-Digital-blanc.png">
<img src="images/KLG-Digital-noir.png" alt="Logo KLG Digital" width="140">
</picture>
</a>
<br>
<b>KLG Digital</b>
<br>
</h1>

**English** · [Français](./README.fr.md)

[![Site](https://img.shields.io/badge/site-klg--digital.ch-a855f7.svg)](https://klg-digital.ch)
[![Hosting](https://img.shields.io/badge/hosting-GitHub%20Pages-222222.svg)](https://pages.github.com)
[![Stack](https://img.shields.io/badge/HTML%20%7C%20CSS%20%7C%20JavaScript-no%20framework-blue.svg)](#tech)
[![Sitemap](https://github.com/KLG-Digital/klg-digital.ch/actions/workflows/update-sitemap.yml/badge.svg)](https://github.com/KLG-Digital/klg-digital.ch/actions/workflows/update-sitemap.yml)

[**Visit the site**](https://klg-digital.ch) · [**Features**](#features) · [**Quick start**](#quick-start) · [**Contact**](https://klg-digital.ch/contact/)

</div>

---

## Description

**KLG Digital** is the personal website of Kevin Lemos Graça, an infrastructure IT specialist (Swiss Federal VET Diploma) based in the Chablais region of Vaud, Switzerland. It brings together four activities — **IT**, **video**, **photo** and **acting** — along with a career timeline, published programs and a contact form. The site itself is in French.

## Pages

| Page | Content |
|------|---------|
| [Home](https://klg-digital.ch/) | The four activities, shown as planets |
| [IT](https://klg-digital.ch/it/) · [Video](https://klg-digital.ch/video/) · [Photo](https://klg-digital.ch/photo/) | Services and work |
| [Acting](https://klg-digital.ch/acting/) | Portfolio: profile, training and projects |
| [Services](https://klg-digital.ch/services/) | Overview of all services |
| [Career](https://klg-digital.ch/parcours/) | Professional timeline |
| [Programs](https://klg-digital.ch/programmes/) | Published programs |
| [About](https://klg-digital.ch/apropos/) · [Contact](https://klg-digital.ch/contact/) | Introduction and form |
| [Privacy](https://klg-digital.ch/privacy/) | Data handling |

## Features

| # | Feature | Description |
|---|---------|-------------|
| 1 | Two themes | Starry sky in dark mode, lunar surface in light mode |
| 2 | Living horizon | In light mode, the moon rises on scroll and the text adapts |
| 3 | Animated timeline | Meteor in dark mode, Mars rover in light mode |
| 4 | Acting portfolio | Projects sorted by type and date, videos in a built-in window |
| 5 | Before / after | Comparison slider for photo editing |
| 6 | Mobile | Layout and menu adapted to small screens |
| 7 | Accessibility | Reduced animations when the system asks for it |
| 8 | Sitemap | Regenerated automatically on every push |

## Preview

| Dark | Light |
|:---:|:---:|
| <img src="docs/screenshots/accueil-sombre.png" alt="Home page in dark mode" width="420"> | <img src="docs/screenshots/accueil-clair.png" alt="Home page in light mode" width="420"> |

## Quick start

```bash
git clone https://github.com/KLG-Digital/klg-digital.ch.git
cd klg-digital.ch
python3 -m http.server 8000
```

Then open <http://localhost:8000>. No install or build step is needed.

## Tech

HTML, CSS and JavaScript, hosted on GitHub Pages with a custom domain. The contact form uses [Web3Forms](https://web3forms.com), icons come from [Font Awesome](https://fontawesome.com).

<details>
<summary><b>Project structure</b></summary>
<br>

```
index.html         home page
*/index.html       one page per folder
style.css          shared styles
js/theme.js        dark / light theme
js/navbar.js       shared navigation bar
js/footer.js       shared footer
js/stars.js        starry background (dark mode)
js/moon.js         lunar surface (light mode)
js/services.js     list of services (single source)
images/            logos and illustrations
docs/screenshots/  images used by the README
```

</details>

<details>
<summary><b>Updating the content</b></summary>
<br>

| What | Where |
|------|-------|
| Services offered | `SERVICES_DATA` in `js/services.js` |
| Acting projects | `PROJECTS` in `acting/index.html` |
| Demo reel | `DEMO_REEL` in `acting/index.html` |
| Before / after comparisons | `COMPARISONS` in `photo/index.html` |

The workflow adds a commit after each push: run `git pull --rebase` before working again. A new page must also be added to the sitemap in `.github/workflows/update-sitemap.yml`.

</details>

## Author

| [StarKev](https://github.com/StarKev) |
|---------------------------------------|
| [![StarKev](https://avatars.githubusercontent.com/u/122538129?s=80&v=4)](https://github.com/StarKev) |

## License

Copyright (C) 2026 Kevin Lemos Graça (StarKev) — KLG Digital.

All rights reserved: texts, photos, videos, logos and code may not be reused without permission. Company logos belong to their respective owners.
