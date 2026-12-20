<div align="center">
  <img src="img/favicon.svg" width="88" alt="Terium icon">

# Terium
**Dark swap-and-token landing page with a price chart and converter.**

[![Live demo](https://img.shields.io/badge/Live%20demo-open-111827?style=for-the-badge)](https://mea6ea6.github.io/crypto-terium/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) ![Git](https://img.shields.io/badge/Git-F05032?style=flat&logo=git&logoColor=white)

<img src="docs/screenshots/home-desktop.png" width="720" alt="Terium home page, desktop">
</div>

## About

A static layout mockup of a crypto swap page ("Terium", TERR/USDT), made as practice in the Yandex Practicum web development course. All prices, charts and the wallet button are placeholders; nothing connects to a blockchain.

Educational layout mockup; not affiliated with the brand; names/logos belong to their owners.

## Screenshots

<p>
  <img src="docs/screenshots/home-desktop.png" width="560" alt="home-desktop">
  <img src="docs/screenshots/home-mobile.png" width="170" alt="home-mobile">
</p>

<p><img src="docs/screenshots/swap-diagram.png" width="560" alt="swap-diagram"></p>

## Features

- Header with anchor navigation (Swap, Token, About) and a "Connect Wallet" button
- Price chart card for TERR/USDT with 5m / 15m / 1h / 1d tabs (`js/diagram.js` switches between four prepared SVG charts)
- Swap converter: TRR and SOL fields convert both ways at a fixed rate of 6.27, rounded to 2 decimals; the MAX button fills in 100 TRR (`js/calc.js`)
- Token promo block, "About the demo" block and footer; the wallet buttons are labelled "(demo)" and do nothing
- Responsive layout: media queries from 1440 down to 440 px (1199, 1024, 840, 768, 580 ...); no horizontal scroll at 390 and 320 px
- Inter font loaded from Google Fonts

## Tech stack

- HTML5, CSS3 (Flexbox, Grid), BEM naming
- Vanilla JavaScript (tabs, converter)
- Git

## Project structure

```text
css/   styles (style.css)
img/   logos, icons, chart SVGs, favicon.svg
js/    calc.js (converter), diagram.js (chart tabs)
index.html
```

## Getting started

No build step. Open `index.html` in a browser, or serve the folder locally:

```bash
git clone https://github.com/Mea6ea6/crypto-terium.git
cd crypto-terium
npx serve .
```

Live demo: https://mea6ea6.github.io/crypto-terium/

## Related projects

Other pages from the same crypto landing-page practice series:

- [crypto-doge](https://github.com/Mea6ea6/crypto-doge)
- [crypto-solscan-1](https://github.com/Mea6ea6/crypto-solscan-1)
- [crypto-solscan-2](https://github.com/Mea6ea6/crypto-solscan-2)
- [crypto-simple-swap](https://github.com/Mea6ea6/crypto-simple-swap)
- [crypto-shib](https://github.com/Mea6ea6/crypto-shib)
- [crypto-serum](https://github.com/Mea6ea6/crypto-serum)
- [crypto-phantom](https://github.com/Mea6ea6/crypto-phantom)
- [crypto-magic-eden](https://github.com/Mea6ea6/crypto-magic-eden)
- [crypto-beastbot](https://github.com/Mea6ea6/crypto-beastbot)
- [crypto-aptos](https://github.com/Mea6ea6/crypto-aptos)

## Notes

- Educational layout mockup; not affiliated with the brand; names/logos belong to their owners.
- Made with the Yandex Practicum web development stack (HTML, CSS, JS, Git, Flexbox, Grid, BEM).
