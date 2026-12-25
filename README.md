# 🍽️ Maison — premium restaurant website

A complete website for a fine-dining restaurant, built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS**. It is written as a reusable white-label template: swap the restaurant's data and menu, and it is ready to deploy for another restaurant, with the same attention to performance, SEO and accessibility.

---

## 🌟 What it does

- 🎨 **A dark, gold-accented room:** a warm palette, soft transitions and a layout built to feel like an evening rather than a menu.
- 📱 **Mobile-first:** tested from 320px to 1920px across the usual breakpoints.
- ♿ **Accessible (WCAG 2.1 AA):** keyboard navigation, ARIA labels, and respect for `prefers-reduced-motion`.
- 🔍 **SEO:** per-page metadata, OpenGraph and Twitter cards, `Restaurant` JSON-LD (with no invented ratings), and generated `sitemap.xml` and `robots.txt`.
- ⚡ **Fast:** no layout shift, optimised Next.js images with priority and lazy loading, and a map that loads only when clicked.
- 💬 **WhatsApp:** a floating button, plus deep links that carry the booking details into the message.
- 📋 **A real menu:** 41 dishes across eight categories, with a scrollable tab bar that behaves like ARIA tabs.
- 🖼️ **Gallery with a lightbox:** a bento grid with a full-screen viewer that supports the arrow keys and traps focus.
- 📅 **Reservations:** a form with inline validation, Egyptian mobile numbers, and a clear confirmation state.

---

## 🛠️ Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (strict mode)
- **UI:** [React](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Type:** [Cairo](https://fonts.google.com/specimen/Cairo) from Google Fonts

---

## 🚀 Getting started

### 1. Requirements
Node.js 18.0.0 or newer.

### 2. Install
```bash
cd maison-restaurant
npm install
```

### 3. Development
```bash
npm run dev
```
Open `http://localhost:3000`.

### 4. Production build
```bash
npm run build
npm run start
```

---

## ⚙️ Environment variables

Create `.env.local` in the project root, using `.env.example` as the template:

```env
# The site's public URL (used for the sitemap and canonical URLs)
NEXT_PUBLIC_SITE_URL=https://kareem-mahmoud-a.github.io/maison-restaurant
```

---

## 🎨 Making it another restaurant

All of the restaurant's data is kept out of the components, so the site can be re-pointed in minutes.

### 1. Identity and contact details
Edit `src/config/restaurant.ts`:
```typescript
export const restaurantConfig = {
  name: "Maison",
  tagline: "Fine dining that pairs an old kitchen with a modern one",
  phone: "+201000000000",
  whatsapp: "201000000000", // digits only, no plus sign
  address: "Nile Corniche, Zamalek, Cairo, Egypt",
  instagram: "https://instagram.com/…",
  facebook: "https://facebook.com/…",
  mapsUrl: "https://maps.google.com/?q=…",
  openingHours: {
    satToThu: "12:00 pm - 12:00 am",
    friday: "1:00 pm - 1:00 am",
  },
};
```

### 2. The menu
Edit `src/data/menu.ts`:
- Add or change dishes in the `menuItems` array.
- The `category` value must match one of the eight categories defined in `src/lib/constants.ts` (`Starters`, `Salads`, `Mains`, `Grills`, `Pizza`, `Burgers`, `Desserts`, `Beverages`).

### 3. Colours
Edit the theme variables in `src/app/globals.css`:
```css
:root {
  --background: #0F0F0F; /* page background */
  --surface: #171717;    /* cards and panels */
  --primary: #C9A227;    /* the accent (gold) */
  --foreground: #FFFFFF; /* body text */
  --muted: #A3A3A3;      /* secondary text */
  --border: #2A2A2A;     /* rules and borders */
}
```

### 4. Images
- To change the gallery, edit the `galleryImages` array in `src/data/gallery.ts`.
- If you use an image host other than Unsplash, add it under `images.remotePatterns` in `next.config.ts`.

### 5. The map
- The map uses click-to-load in `src/components/contact/GoogleMap.tsx`.
- Replace the `embedUrl` in that file with the embed link for the new address.

---

## 📁 Project structure

```
maison-restaurant/
├── src/
│   ├── app/                    # App Router pages and routes
│   │   ├── about/              # about the restaurant
│   │   ├── contact/            # contact details and the map
│   │   ├── gallery/            # gallery and lightbox
│   │   ├── menu/               # the full menu
│   │   ├── reservation/        # the booking form
│   │   ├── globals.css         # global styles and the Tailwind theme
│   │   ├── layout.tsx          # root layout and shared metadata
│   │   ├── page.tsx            # home page and JSON-LD
│   │   ├── robots.ts           # generates robots.txt
│   │   └── sitemap.ts          # generates sitemap.xml
│   ├── components/             # components, grouped by role
│   │   ├── contact/            # contact cards and the map
│   │   ├── footer/             # the footer
│   │   ├── gallery/            # bento grid and lightbox
│   │   ├── hero/               # the opening screen
│   │   ├── layout/             # home page sections (about, chef, trust, FAQ)
│   │   ├── menu/               # dish cards and category tabs
│   │   ├── navigation/         # navbar and mobile menu
│   │   ├── reservation/        # booking form and booking banner
│   │   └── ui/                 # shared pieces (cards, accordion, WhatsApp button)
│   ├── config/                 # the restaurant's own settings
│   ├── data/                   # dishes, gallery, testimonials, FAQs
│   ├── lib/                    # helpers and the WhatsApp link builder
│   └── types/                  # TypeScript types
├── public/                     # static files and the favicon
├── .env.example                # environment template
├── next.config.ts              # Next.js config and image hosts
├── tsconfig.json               # strict TypeScript config
└── README.md
```

---

## 🌐 The live site

The live site is <https://kareem-mahmoud-a.github.io/maison-restaurant/>, published from the `gh-pages` branch through GitHub Pages. `NEXT_PUBLIC_SITE_URL` in `.env.example` points at that address, so booking and share links resolve against it.

An older Vercel project for this repository still exists but is not maintained and serves a build from before the Next.js rewrite; the GitHub Pages site above is the current one.

---

## 📑 Commands

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Local development server with hot reloading. |
| `npm run build` | A production build. |
| `npm run start` | Serve the production build locally. |
| `npm run lint` | Run ESLint. |

---

## 📜 Licence and reuse

The project is built to be handed to a restaurant and used commercially. All content lives in data files and the restaurant config, so a new restaurant is a data change rather than a code change.
