# Saasdesk — Astro SaaS Landing Page Theme

Saasdesk is a single-page SaaS/HR-product marketing site built with [Astro](https://astro.build). It includes a hero, benefits, features, use cases, testimonial slider, integrations, reviews, pricing, FAQs, client logos, and a "for your team" section, plus login/signup pages.

## Getting Started

```sh
npm install
npm run dev
```

The dev server runs at `http://localhost:4321`.

## Project Structure

```text
/
├── public/               # Static assets (fonts, base/theme CSS, favicons)
├── src/
│   ├── assets/images/    # Local, optimized images used by components
│   ├── components/       # One .astro component per page section (Hero, Benefits, Pricing, ...)
│   ├── data/             # Content for each section (copy, links, pricing tiers, etc.)
│   ├── layouts/          # Layout.astro — shared <head>, navbar, and page chrome
│   ├── pages/             # index.astro, login.astro, signup.astro
│   ├── scripts/           # Shared vanilla-JS helpers (e.g. tab switching)
│   └── styles/            # Global CSS
└── astro.config.mjs
```

## Customizing

- **Site-wide settings** (name, logo, social links, contact info, copyright) live in `src/data/site-config.js` — update this file to rebrand the site.
- **Section content** lives in `src/data/*.js` (one file per section). Edit these instead of the `.astro` templates to change copy, pricing, testimonials, FAQs, etc.
- **Styling** uses plain CSS (`public/css` + Astro scoped `<style>` blocks in each component), not a utility framework.
- **Animation** is handled with [GSAP](https://gsap.com/), dynamically imported per-component only where needed.
- The testimonial slider uses [Swiper](https://swiperjs.com/).

## Commands

All commands are run from the root of the project, from a terminal:

| Command           | Action                                       |
| :----------------- | :-------------------------------------------- |
| `npm install`       | Installs dependencies                         |
| `npm run dev`       | Starts local dev server at `localhost:4321`   |
| `npm run build`     | Build your production site to `./dist/`       |
| `npm run preview`   | Preview your build locally, before deploying  |
| `npm run astro ...` | Run CLI commands like `astro add`, `astro check` |

## Learn More

Check the [Astro documentation](https://docs.astro.build) or join the [Astro Discord](https://astro.build/chat).

## License

[MIT](./LICENSE)
