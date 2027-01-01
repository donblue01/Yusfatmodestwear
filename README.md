# Yusfat Modest Wears — Business Website Repository

A responsive, modern storefront and brand identity website for **Yusfat Modest Wears**, based in **Ilorin, Kwara State, Nigeria**, offering **nationwide & worldwide delivery** with **payment before delivery** and **24/7 chat support**.

## What We Offer

- **Men's Jalabia (Thobes):** Emerald green, teal, olive, and forest green classic and textured styles with gold and crystal button detailing (sample sizes shown: 58 XL, 60 XL, 62 XL, and tailored styles).
- **Women's Abaya & Ladies' Jalabia:** Embroidered, beaded, and ombre modest gowns crafted for comfort and elegance (including Model Codes `124` and `1460`).
- **Hijabs & Matching Sets:** Coordinating modest hijabs paired with selected abaya and jalabia styles.
- **Men's Embroidered Caps (Fila / Hula):** Traditional hand-patterned woven caps (sample sizes shown: `22.5` and `23`).

## Business Contact & Delivery Information

| Detail | Information |
| :--- | :--- |
| **Location / Dispatch Hub** | Ilorin, Kwara State, Nigeria |
| **Delivery Coverage** | Local (Ilorin), Nationwide (Nigeria), and Worldwide |
| **Payment Policy** | Payment before delivery |
| **Phone / WhatsApp** | `08131590975` (`+234 813 159 0975`) — [Chat on WhatsApp](https://wa.me/2348131590975) |
| **Email** | `yusuffatimah1403@gmail.com` |
| **Support Hours** | 24/7 Chat Support, WhatsApp, and Email |

## Repository Structure

```text
yusfat-modest-wears-repo/
├── index.html                  # Main storefront page (welcome hero, product catalog, policy, contact, 24hr chat)
├── README.md                   # Documentation, setup, and deployment instructions
└── assets/
    ├── css/
    │   └── styles.css          # Brand palette, typography, responsive layout, modals, and chat widget styles
    ├── js/
    │   └── app.js              # Product catalog, filtering, quick view, inquiry bag, WhatsApp/Email links, 24hr chat
    └── images/
        ├── logo.jpg            # Custom Yusfat Modest Wears emblem logo
        └── products/           # Real sample product photos displayed after the welcome section
            ├── mens-jalabia-emerald-satin.jpg
            ├── mens-jalabia-emerald-58xl.jpg
            ├── mens-jalabia-teal-60xl.jpg
            ├── mens-jalabia-olive-62xl.jpg
            ├── mens-jalabia-forest-chain.jpg
            ├── womens-abaya-ombre-hijab.jpg
            ├── womens-abaya-emerald-124.jpg
            ├── womens-abaya-teal-1460.jpg
            ├── mens-cap-geometric-22-5.jpg
            └── mens-cap-navy-gold-23.jpg
```

## Key Features Included

- **Brand Identity & Custom Logo:** Deep emerald green (`#0b3d2e`), antique gold (`#c9a24b`), and warm ivory (`#faf8f3`) palette with a custom geometric emblem logo.
- **Featured Products Immediately After Welcome:** Visitors immediately see the real sample collection right beneath the welcome banner.
- **Category Filtering & Search:** Filter by Men's Jalabia, Women's Abaya & Jalabia, Men's Caps, or Hijab Sets, or search by keyword, color, code, or size.
- **Quick View & Inquiry Bag:** Inspect product details, choose size and quantity, collect multiple items in an inquiry bag, enter a delivery address, and send a complete pre-filled order directly to WhatsApp or email.
- **24/7 Interactive Chat Support Widget:** Floating chat bubble with instant automated answers for delivery coverage, payment-before-delivery policy, sizing, product categories, and one-tap escalation to live WhatsApp support.
- **Contact & Delivery Address Form:** Lets buyers submit their full delivery address and message via WhatsApp (`wa.me/2348131590975`), email (`yusuffatimah1403@gmail.com`), or copy-to-clipboard summary.
- **Zero Build Tools Required:** Pure HTML, CSS, and vanilla JavaScript — works directly in any browser or static host.

## Quick Customization Guide

1. **Add Product Prices:** Open `assets/js/app.js` and edit the `price` field on each item in the `PRODUCTS` array (currently set to `"Price on inquiry"` so no placeholder numbers are shown).
2. **Add More Products:** Place new photos inside `assets/images/products/` and add matching entries to the `PRODUCTS` array in `assets/js/app.js`.
3. **Update Contact or Bank Details:** Edit `BUSINESS` in `assets/js/app.js` to change the brand name, WhatsApp number, email, or hub location. For security, bank transfer details should be shared directly on WhatsApp or email after order confirmation rather than hardcoded publicly if you prefer.
4. **Add Street Address:** Replace `Ilorin, Kwara State, Nigeria` in `index.html` and `assets/js/app.js` with your client's full shop street address if she wants walk-in visits listed.

## Deploy for Free

### Option 1: GitHub Pages
1. Create a new GitHub repository and upload all files inside this folder (`index.html`, `README.md`, and `assets/`).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Your live website will be published at `https://<your-username>.github.io/<repo-name>/`.

### Option 2: Netlify / Vercel
- Drag and drop the extracted repository folder into [Netlify Drop](https://app.netlify.com/drop), or import the GitHub repository into Vercel with zero build commands.
