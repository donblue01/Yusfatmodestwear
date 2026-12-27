# Yusfat Modest Wears — Business Website Repository

A complete, ready-to-deploy website repository for **Yusfat Modest Wears**, based in **Ilorin, Kwara State, Nigeria**, offering **nationwide delivery across Nigeria**, **payment before delivery**, and **24/7 chat support**.

## Store Description

Welcome to **Yusfat Modest Wears**, your trusted modest fashion store based in **Ilorin, Kwara State, Nigeria**. We specialize in elegant, quality-crafted ladies' and men's jalabia, women's abayas, matching hijabs, and traditional embroidered men's caps designed for everyday comfort, Jummah, Eid, and special occasions.

## Business Contact & Delivery Information

| Detail | Information |
| :--- | :--- |
| **Store Name** | Yusfat Modest Wears |
| **Location / Dispatch Hub** | Ilorin, Kwara State, Nigeria |
| **Delivery Coverage** | Local (Ilorin) & Nationwide across Nigeria |
| **Payment Policy** | Payment before delivery |
| **Phone / WhatsApp** | `08131590975` (`+234 813 159 0975`) — [Chat on WhatsApp](https://wa.me/2348131590975) |
| **Email** | `yusuffatimah1403@gmail.com` |
| **Support Hours** | 24/7 Live Chat Support, WhatsApp, Phone & Email |

## What We Offer

- **Men's Jalabia (Thobes):** Emerald green, teal, olive, and forest green classic and textured styles with gold and crystal button detailing (sample sizes shown: 58 XL, 60 XL, 62 XL, and tailored styles).
- **Women's Abaya & Ladies' Jalabia:** Embroidered, beaded, and ombre modest gowns (including Model Codes `124` and `1460`).
- **Hijabs & Matching Sets:** Coordinating modest hijabs paired with selected abaya and jalabia styles.
- **Men's Embroidered Caps (Fila / Hula):** Traditional woven geometric caps (sample sizes shown: `22.5` and `23`).

## Repository Structure

```text
yusfat-modest-wears-repo/
├── index.html                        # Main storefront (welcome, products, delivery, contact, 24hr chat)
├── README.md                         # Full documentation and setup guide
├── DESCRIPTION.md                    # Short & full store descriptions for GitHub and social bios
├── .nojekyll                         # Disables Jekyll processing for clean GitHub Pages hosting
├── .github/
│   └── workflows/
│       └── deploy.yml                # Automated GitHub Actions workflow for GitHub Pages
└── assets/
    ├── css/
    │   └── styles.css                # Responsive styling (emerald green, antique gold, ivory theme)
    ├── js/
    │   └── app.js                    # Product catalog, search, filters, quick view, bag, WhatsApp/email, 24hr chat
    └── images/
        ├── logo.jpg                  # Custom YMW Yusfat Modest Wears emblem logo
        └── products/                 # 10 real sample product photos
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

## Features Included

- **Custom Brand Logo:** Emerald-and-gold **YMW** emblem logo for **Yusfat Modest Wears**.
- **Products Right After Welcome:** All 10 uploaded product samples display immediately beneath the hero section.
- **Filtering & Search:** Filter by Men's Jalabia, Women's Abaya & Jalabia, Hijab Sets, or Men's Caps, or search by keyword, color, code, or size.
- **Quick View & Inquiry Bag:** Select size and quantity, save items in the inquiry bag, enter a delivery address in Nigeria, and send a pre-filled order directly to WhatsApp or email.
- **24/7 Live Chat Support Widget:** Instant answers on nationwide delivery, payment before delivery, available sizes, products, and one-tap handoff to WhatsApp (`08131590975`).
- **Automated Deployment Workflow:** `.github/workflows/deploy.yml` is already included for instant GitHub Pages publishing.

## How to Deploy on GitHub Pages

1. Extract `yusfat-modest-wears-repo.zip`.
2. Upload all contents of the folder (including the hidden `.github/` folder and `.nojekyll` file) to the root of your GitHub repository on the `main` branch.
3. On GitHub, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. Push any change (or run the workflow manually under the **Actions** tab) to publish your site automatically at `https://<your-username>.github.io/<repo-name>/`.

## Quick Customization

- **Add Prices:** Update the `price` field for each item in `assets/js/app.js` (currently set to `"Price on inquiry"`).
- **Add New Products:** Drop photos into `assets/images/products/` and add matching objects to `PRODUCTS` in `assets/js/app.js`.
- **Add Full Street Address:** Update `Ilorin, Kwara State, Nigeria` in `index.html` and `assets/js/app.js` whenever you want a street address shown.
