# Stellar Data Solutions — Company Website

A fast, modern marketing site for **Stellar Data Solutions**, a Data, AI & Cloud consulting and
talent firm. Built as a single-page application with multi-page routing, smooth scroll-reveal
animations, and a clean, business-standard design system in a blue brand palette.

## ✨ Highlights

- **Five pages** — Home, Services, Industries, About, Contact (plus a styled 404)
- **Industry-standard navbar** — sticky, blurred-on-scroll, fully responsive with a mobile menu
- **Real, synthesized content** — services, industries, process, values and engagement models
  written for a data/AI/cloud consultancy (not lorem ipsum)
- **Custom vector visuals** — an animated hero "data platform" dashboard, brand logo, favicon and
  Open Graph image, all hand-built as SVG (no external image dependencies)
- **Icon system** — [lucide-react](https://lucide.dev) line icons throughout
- **Motion** — tasteful entrance animations via [framer-motion](https://www.framer.com/motion/),
  with `prefers-reduced-motion` respected
- **SEO-ready** — meta description, Open Graph/Twitter tags, semantic HTML and a theme color
- **Accessible** — keyboard focus styles, ARIA labels, reduced-motion support and balanced text

## 🧱 Tech stack

| Concern        | Choice                                  |
| -------------- | --------------------------------------- |
| Build tool     | [Vite](https://vite.dev)                |
| UI library     | React 19 + TypeScript                   |
| Styling        | [Tailwind CSS v4](https://tailwindcss.com) |
| Routing        | React Router                            |
| Icons          | lucide-react                            |
| Animation      | framer-motion                           |
| Fonts          | Sora (display) + Inter (body)           |

## 🚀 Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check and build for production -> dist/
npm run preview  # preview the production build locally
```

## 📁 Project structure

```
src/
├── components/        # Navbar, Footer, CTA, PageHeader, HeroVisual
│   └── ui/            # Logo, Reveal (motion), SectionHeading
├── data/
│   └── content.ts     # Single source of truth for all site copy & data
├── pages/             # Home, Services, Industries, About, Contact, NotFound
├── App.tsx            # Routes + scroll restoration
├── main.tsx           # App entry (Router)
└── index.css          # Tailwind theme, design tokens & component classes
public/
├── favicon.svg        # Brand mark
└── og-image.svg       # Social sharing card
```

## 🎨 Editing content

All copy lives in [`src/data/content.ts`](src/data/content.ts) — update the company details,
services, industries, testimonials and stats there and the whole site reflects the change. Brand
colors and design tokens are defined in the `@theme` block of
[`src/index.css`](src/index.css).

## 📝 Notes

- The contact form is wired for a client-side success state. Connect it to your backend, a form
  service (Formspree, Basin) or an email API to start receiving submissions.
- Replace the placeholder phone, email and address in `content.ts` with your real details before
  going live.

---

© Stellar Data Solutions, LLC
