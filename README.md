 badge-1
 badge-1
 HEAD
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0b0a09,50:7a5a22,100:c9a45c&height=240&section=header&text=MAISON%20AURELIA&fontSize=64&fontColor=f5efe3&animation=fadeIn&fontAlignY=40&desc=Timeless%20luxury%2C%20crafted%20in%20gold.&descAlignY=62&descSize=20" alt="Maison Aurelia banner" />

<img src="public/logo.svg" width="110" alt="Maison Aurelia logo" />

<a href="https://git.io/typing-svg">
  <img src="https://readme-typing-svg.demolab.com?font=Cormorant+Garamond&weight=600&size=28&duration=3200&pause=1000&color=C9A45C&center=true&vCenter=true&width=700&lines=Haute+horlogerie+for+the+modern+web;Watches+%C2%B7+Jewellery+%C2%B7+Fragrance+%C2%B7+Leather;Built+with+React+%2B+Vite;Black+%26+gold.+Pure+elegance." alt="Typing animation" />
</a>

<br />

![React](https://img.shields.io/badge/React-18-0b0a09?style=for-the-badge&logo=react&logoColor=c9a45c)
![Vite](https://img.shields.io/badge/Vite-5-0b0a09?style=for-the-badge&logo=vite&logoColor=c9a45c)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-0b0a09?style=for-the-badge&logo=javascript&logoColor=c9a45c)
![Lucide](https://img.shields.io/badge/Icons-Lucide-0b0a09?style=for-the-badge&logo=lucide&logoColor=c9a45c)
![License](https://img.shields.io/badge/License-MIT-0b0a09?style=for-the-badge&color=c9a45c)

</div>

---

## ✦ About

**Maison Aurelia** is a luxury boutique front-end built with **React (JavaScript)** and **Vite**.
It is a complete, single-page storefront experience for a fictional heritage house — with a cinematic hero,
interactive product catalogue, quick-view modal, slide-out shopping bag, testimonials and a private-circle newsletter.

> The brand, products and testimonials are **fictional** and the product art is drawn entirely in **SVG**,
> so there are no external image dependencies and no copyright concerns.

---

## ✦ Highlights

| | Feature | Details |
|---|---|---|
| 🕰️ | **Animated hero** | A live gold watch with moving hands, orbiting rings and a soft floating motion |
| 🛍️ | **Boutique** | 8 products, category filter tabs, tags (New, Limited, Bestseller) |
| 🔍 | **Quick view** | Accessible modal with details, price and guarantees. Closes with `Esc` |
| 👜 | **Shopping bag** | Slide-out drawer, quantity controls, live subtotal, saved in `localStorage` |
| ✨ | **Scroll reveals** | Sections glide in using `IntersectionObserver` |
| 💬 | **Testimonials** | Auto-rotating client voices with manual dots |
| 💌 | **Newsletter** | Validated sign-up form with a graceful confirmation state |
| 📱 | **Fully responsive** | Mobile menu, fluid grids, touch-friendly controls |
| ♿ | **Accessible** | ARIA labels, keyboard support, `prefers-reduced-motion` respected |
| 🪶 | **Lightweight** | Only 3 runtime dependencies: `react`, `react-dom`, `lucide-react` |

---

## ✦ Quick Start

**Requirements:** [Node.js](https://nodejs.org/) 18 or newer.

```bash
# 1. Open the project folder
cd maison-aurelia

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open the local address shown in your terminal (usually `http://localhost:5173`).

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Creates an optimised production build in `dist/` |
| `npm run preview` | Serves the production build locally |

---

## ✦ Project Structure

```
💎 maison-aurelia
 ┣ 📂 public
 ┃ ┗ 🖼️  logo.svg               → brand mark and favicon
 ┣ 📂 src
 ┃ ┣ 📂 components
 ┃ ┃ ┣ Navbar.jsx              → sticky navigation, mobile menu, bag button
 ┃ ┃ ┣ Hero.jsx                → headline, CTAs, animated watch
 ┃ ┃ ┣ Collections.jsx         → four collection cards
 ┃ ┃ ┣ Boutique.jsx            → filterable product grid
 ┃ ┃ ┣ ProductModal.jsx        → quick-view dialog
 ┃ ┃ ┣ CartDrawer.jsx          → slide-out shopping bag
 ┃ ┃ ┣ Atelier.jsx             → craftsmanship pillars
 ┃ ┃ ┣ Testimonials.jsx        → rotating client quotes
 ┃ ┃ ┣ Newsletter.jsx          → email sign-up
 ┃ ┃ ┣ Footer.jsx              → links and socials
 ┃ ┃ ┣ ProductArt.jsx          → original SVG illustrations
 ┃ ┃ ┗ Reveal.jsx              → scroll-reveal wrapper
 ┃ ┣ 📂 data
 ┃ ┃ ┗ products.js             → catalogue and collections
 ┃ ┣ 📂 utils
 ┃ ┃ ┗ format.js               → currency formatting
 ┃ ┣ App.jsx                   → state: cart, filter, modal, toast
 ┃ ┣ index.css                 → design system and styles
 ┃ ┗ main.jsx                  → React entry point
 ┣ 📄 index.html               → Vite mount shell
 ┣ 📄 vite.config.js
 ┣ 📄 package.json
 ┗ 📘 README.md
```

---

## ✦ Design System

### Palette

| Token | Hex | Use |
|---|---|---|
| `--black` | `#0b0a09` | Page background |
| `--charcoal` | `#14120f` | Alternate sections |
| `--panel` | `#1a1713` | Cards and drawers |
| `--gold` | `#c9a45c` | Accents, borders, icons |
| `--gold-light` | `#e8d3a2` | Prices and highlights |
| `--ivory` | `#f5efe3` | Primary text |

### Typography

| Role | Font |
|---|---|
| Headings, prices | **Cormorant Garamond** (serif) |
| Body, labels, buttons | **Montserrat** (sans-serif) |

### Motion

Slow, deliberate easing (`cubic-bezier(0.22, 0.8, 0.28, 1)`) keeps every interaction calm and expensive-feeling.
Animations are automatically reduced for visitors who prefer less motion.

---

## ✦ Customise

**Add or edit a product** in `src/data/products.js`:

```js
{
  id: 9,
  name: "Your New Piece",
  category: "Watches",     // Watches | Jewellery | Fragrance | Leather
  art: "watch",            // watch | ring | pendant | perfume | bag
  price: 8900,
  tagline: "A short, elegant line",
  description: "A longer description shown in the quick-view dialog.",
  badge: "New",            // or null
}
```

**Change the colours:** edit the CSS variables at the top of `src/index.css`.

**Use real photography:** replace `<ProductArt />` in `Boutique.jsx` with an `<img>` tag
and add an `image` field to each product.

**Connect a real checkout:** replace the `checkout` function in `App.jsx` with a call
to Stripe, Shopify or your own API.

---

## ✦ Deploy

The production build in `dist/` is static, so it can be hosted anywhere:

- **Vercel / Netlify:** import the repository, build command `npm run build`, output directory `dist`
- **GitHub Pages:** build, then publish the `dist` folder

---

## ✦ Roadmap

- [x] Animated hero, collections, boutique
- [x] Quick-view modal and persistent shopping bag
- [x] Testimonials and newsletter
- [ ] Product detail pages with routing
- [ ] Wishlist
- [ ] Currency and language switcher
- [ ] Real payment integration

---

## ✦ License

Released under the **MIT License**. Feel free to learn from it, adapt it and build on it.

<div align="center">

<br />

**Maison Aurelia** · *Patience is the greatest luxury.*

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:c9a45c,50:7a5a22,100:0b0a09&height=130&section=footer" alt="footer" />

</div>

# Ben vs. Talking Ben 🛸🐶

A 100% **Python** single-page project with **zero backend**, **zero database**, and **maximum attitude**.

---

## Animated Cartoons

| Ben 10 | Talking Ben |
| :---: | :---: |
| <img src="./assets/ben10.gif" width="250" alt="Ben 10" /> | <img src="./assets/ben.gif" width="250" alt="Talking Ben" /> |
| *Presses the Omnitrix—gets a syntax error.* | *Checks your code, says "Ugh", and closes the laptop.* |

---

## Why This Exists
- **No backend** because even a single page doesn't deserve server stress.
- **Pure Python** so GitHub shows Python as the main language.
- **Funny & simple** for GitHub and Vercel.

---

## Run Locally

```bash
git clone [https://github.com/YOUR_USERNAME/ben-vs-talking-ben.git](https://github.com/YOUR_USERNAME/ben-vs-talking-ben.git)
cd ben-vs-talking-ben
python app.py
 8b6f89852d59dc5eb9e5be6d2ed21f675e04481f
b a d g e   1 
 
 


# frontend-contribution-demo

Frontend development practice

## Accessibility Guidelines

This project aims to provide an accessible user experience.

- Use semantic HTML elements.
- Add descriptive labels to form fields.
- Provide alternative text for meaningful images.
- Maintain sufficient color contrast.
- Ensure keyboard navigation works correctly.

## Form Validation Guidelines

- Validate required fields before submission.
- Display clear and helpful error messages.
- Use appropriate HTML input types.
- Provide accessible validation feedback.
- Prevent invalid form submissions.
- Clearly identify fields that require correction.
 main

HEAD
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0b0a09,50:7a5a22,100:c9a45c&height=240&section=header&text=MAISON%20AURELIA&fontSize=64&fontColor=f5efe3&animation=fadeIn&fontAlignY=40&desc=Timeless%20luxury%2C%20crafted%20in%20gold.&descAlignY=62&descSize=20" alt="Maison Aurelia banner" />

<img src="public/logo.svg" width="110" alt="Maison Aurelia logo" />

<a href="https://git.io/typing-svg">
  <img src="https://readme-typing-svg.demolab.com?font=Cormorant+Garamond&weight=600&size=28&duration=3200&pause=1000&color=C9A45C&center=true&vCenter=true&width=700&lines=Haute+horlogerie+for+the+modern+web;Watches+%C2%B7+Jewellery+%C2%B7+Fragrance+%C2%B7+Leather;Built+with+React+%2B+Vite;Black+%26+gold.+Pure+elegance." alt="Typing animation" />
</a>

<br />

![React](https://img.shields.io/badge/React-18-0b0a09?style=for-the-badge&logo=react&logoColor=c9a45c)
![Vite](https://img.shields.io/badge/Vite-5-0b0a09?style=for-the-badge&logo=vite&logoColor=c9a45c)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-0b0a09?style=for-the-badge&logo=javascript&logoColor=c9a45c)
![Lucide](https://img.shields.io/badge/Icons-Lucide-0b0a09?style=for-the-badge&logo=lucide&logoColor=c9a45c)
![License](https://img.shields.io/badge/License-MIT-0b0a09?style=for-the-badge&color=c9a45c)

</div>

---

## ✦ About

**Maison Aurelia** is a luxury boutique front-end built with **React (JavaScript)** and **Vite**.
It is a complete, single-page storefront experience for a fictional heritage house — with a cinematic hero,
interactive product catalogue, quick-view modal, slide-out shopping bag, testimonials and a private-circle newsletter.

> The brand, products and testimonials are **fictional** and the product art is drawn entirely in **SVG**,
> so there are no external image dependencies and no copyright concerns.

---

## ✦ Highlights

| | Feature | Details |
|---|---|---|
| 🕰️ | **Animated hero** | A live gold watch with moving hands, orbiting rings and a soft floating motion |
| 🛍️ | **Boutique** | 8 products, category filter tabs, tags (New, Limited, Bestseller) |
| 🔍 | **Quick view** | Accessible modal with details, price and guarantees. Closes with `Esc` |
| 👜 | **Shopping bag** | Slide-out drawer, quantity controls, live subtotal, saved in `localStorage` |
| ✨ | **Scroll reveals** | Sections glide in using `IntersectionObserver` |
| 💬 | **Testimonials** | Auto-rotating client voices with manual dots |
| 💌 | **Newsletter** | Validated sign-up form with a graceful confirmation state |
| 📱 | **Fully responsive** | Mobile menu, fluid grids, touch-friendly controls |
| ♿ | **Accessible** | ARIA labels, keyboard support, `prefers-reduced-motion` respected |
| 🪶 | **Lightweight** | Only 3 runtime dependencies: `react`, `react-dom`, `lucide-react` |

---

## ✦ Quick Start

**Requirements:** [Node.js](https://nodejs.org/) 18 or newer.

```bash
# 1. Open the project folder
cd maison-aurelia

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open the local address shown in your terminal (usually `http://localhost:5173`).

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Creates an optimised production build in `dist/` |
| `npm run preview` | Serves the production build locally |

---

## ✦ Project Structure

```
💎 maison-aurelia
 ┣ 📂 public
 ┃ ┗ 🖼️  logo.svg               → brand mark and favicon
 ┣ 📂 src
 ┃ ┣ 📂 components
 ┃ ┃ ┣ Navbar.jsx              → sticky navigation, mobile menu, bag button
 ┃ ┃ ┣ Hero.jsx                → headline, CTAs, animated watch
 ┃ ┃ ┣ Collections.jsx         → four collection cards
 ┃ ┃ ┣ Boutique.jsx            → filterable product grid
 ┃ ┃ ┣ ProductModal.jsx        → quick-view dialog
 ┃ ┃ ┣ CartDrawer.jsx          → slide-out shopping bag
 ┃ ┃ ┣ Atelier.jsx             → craftsmanship pillars
 ┃ ┃ ┣ Testimonials.jsx        → rotating client quotes
 ┃ ┃ ┣ Newsletter.jsx          → email sign-up
 ┃ ┃ ┣ Footer.jsx              → links and socials
 ┃ ┃ ┣ ProductArt.jsx          → original SVG illustrations
 ┃ ┃ ┗ Reveal.jsx              → scroll-reveal wrapper
 ┃ ┣ 📂 data
 ┃ ┃ ┗ products.js             → catalogue and collections
 ┃ ┣ 📂 utils
 ┃ ┃ ┗ format.js               → currency formatting
 ┃ ┣ App.jsx                   → state: cart, filter, modal, toast
 ┃ ┣ index.css                 → design system and styles
 ┃ ┗ main.jsx                  → React entry point
 ┣ 📄 index.html               → Vite mount shell
 ┣ 📄 vite.config.js
 ┣ 📄 package.json
 ┗ 📘 README.md
```

---

## ✦ Design System

### Palette

| Token | Hex | Use |
|---|---|---|
| `--black` | `#0b0a09` | Page background |
| `--charcoal` | `#14120f` | Alternate sections |
| `--panel` | `#1a1713` | Cards and drawers |
| `--gold` | `#c9a45c` | Accents, borders, icons |
| `--gold-light` | `#e8d3a2` | Prices and highlights |
| `--ivory` | `#f5efe3` | Primary text |

### Typography

| Role | Font |
|---|---|
| Headings, prices | **Cormorant Garamond** (serif) |
| Body, labels, buttons | **Montserrat** (sans-serif) |

### Motion

Slow, deliberate easing (`cubic-bezier(0.22, 0.8, 0.28, 1)`) keeps every interaction calm and expensive-feeling.
Animations are automatically reduced for visitors who prefer less motion.

---

## ✦ Customise

**Add or edit a product** in `src/data/products.js`:

```js
{
  id: 9,
  name: "Your New Piece",
  category: "Watches",     // Watches | Jewellery | Fragrance | Leather
  art: "watch",            // watch | ring | pendant | perfume | bag
  price: 8900,
  tagline: "A short, elegant line",
  description: "A longer description shown in the quick-view dialog.",
  badge: "New",            // or null
}
```

**Change the colours:** edit the CSS variables at the top of `src/index.css`.

**Use real photography:** replace `<ProductArt />` in `Boutique.jsx` with an `<img>` tag
and add an `image` field to each product.

**Connect a real checkout:** replace the `checkout` function in `App.jsx` with a call
to Stripe, Shopify or your own API.

---

## ✦ Deploy

The production build in `dist/` is static, so it can be hosted anywhere:

- **Vercel / Netlify:** import the repository, build command `npm run build`, output directory `dist`
- **GitHub Pages:** build, then publish the `dist` folder

---

## ✦ Roadmap

- [x] Animated hero, collections, boutique
- [x] Quick-view modal and persistent shopping bag
- [x] Testimonials and newsletter
- [ ] Product detail pages with routing
- [ ] Wishlist
- [ ] Currency and language switcher
- [ ] Real payment integration

---

## ✦ License

Released under the **MIT License**. Feel free to learn from it, adapt it and build on it.

<div align="center">

<br />

**Maison Aurelia** · *Patience is the greatest luxury.*

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:c9a45c,50:7a5a22,100:0b0a09&height=130&section=footer" alt="footer" />

</div>

# Ben vs. Talking Ben 🛸🐶

A 100% **Python** single-page project with **zero backend**, **zero database**, and **maximum attitude**.

---

## Animated Cartoons

| Ben 10 | Talking Ben |
| :---: | :---: |
| <img src="./assets/ben10.gif" width="250" alt="Ben 10" /> | <img src="./assets/ben.gif" width="250" alt="Talking Ben" /> |
| *Presses the Omnitrix—gets a syntax error.* | *Checks your code, says "Ugh", and closes the laptop.* |

---

## Why This Exists
- **No backend** because even a single page doesn't deserve server stress.
- **Pure Python** so GitHub shows Python as the main language.
- **Funny & simple** for GitHub and Vercel.

---

## Run Locally

```bash
git clone [https://github.com/YOUR_USERNAME/ben-vs-talking-ben.git](https://github.com/YOUR_USERNAME/ben-vs-talking-ben.git)
cd ben-vs-talking-ben
python app.py
 8b6f89852d59dc5eb9e5be6d2ed21f675e04481f
 main
