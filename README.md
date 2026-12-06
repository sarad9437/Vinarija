# Vinarija♥ — Wine Shop Website

A multi-page website for a wine shop, built with plain **HTML, CSS and JavaScript**, with no frameworks and no build step.
Visitors can browse the wine catalog, put together an order in the cart and sign up.

> University homework project (Domaći 2). The website content is in Serbian.

---

## Pages

### Home (`home.html`)
- Hero section with a quote and three highlights: wide selection, order now, open non-stop
- **"Novo u ponudi"** (New in stock): a row of featured wines with star ratings and prices
- **About us** and **Contact** sections (address, phone, social links)
- The cart and sign-up pages open from the basket and user icons in the header

### Wines (`products.html`)
A catalog of **24 wines** in four groups, each with a bottle photo, name and price in RSD:
- **Red wines** (Crna vina): Vranac, Medveđa krv, Kratošija, Rubin Merlot…
- **White wines** (Bela vina): Aleksandrović Trijumf, Doja Chardonnay, Smederevka, Graševina…
- **Rosé** (Rose): Aleksić Barbara, Ždrebac Rose, Rubin Rose…
- **Fruit wines** (Voćna vina): blackberry wine, raspberry wine, Sangria, Sangria White

### Cart (`cart.html`)
- A table with every wine: photo, name, unit price, quantity field and line total
- Changing a quantity recalculates the line total and the **order total** (JavaScript)
- Negative quantities are rejected with a message
- Each row can be removed with the **×** button
- The **Plati** (Pay) button shows a purchase confirmation

### Sign up (`signup.html`)
A registration form with first name, last name, password and password confirmation, gender, email, phone number and address.

---

## Built with

- **HTML5**: page structure
- **CSS3**: a separate stylesheet for each page, custom layout and styling
- **JavaScript (vanilla)**: cart calculations and confirmation pop-ups
- **[Font Awesome](https://fontawesome.com/)**: icons (loaded from a CDN)

---

## Project structure

```
Vinarija/
├── home.html            # Home page
├── home.style.css
├── products.html        # Wine catalog
├── products.style.css
├── cart.html            # Shopping cart
├── cart.style.css
├── cart.script.js       # Cart logic (quantities, totals, remove row)
├── signup.html          # Registration form
├── signup.style.css
├── signup.script.js     # Registration confirmation
├── Slike/               # Images: wine bottles, banners, logo, background
├── Script/              # Copies of the JavaScript files
├── Style/               # Copies of the CSS files
└── Dokumantacija/       # Project documentation (Word)
```

---

## How to run

You don't need to install or build anything.

1. Clone the repository (or download it as a ZIP from GitHub):
   ```bash
   git clone https://github.com/sarad9437/Vinarija.git
   ```
2. Open **`home.html`** in any web browser.

An internet connection is needed only for the Font Awesome icons.

---

## Author

**Sara Da Rold**, [@sarad9437](https://github.com/sarad9437)
