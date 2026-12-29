# Petr Teplý

Petr Teplý helps industrial suppliers manage key accounts, negotiate prices and coordinate projects across Europe.

[English profile](https://majkey25.github.io/petrteply/) · [Český profil](https://majkey25.github.io/petrteply/cs/)

## Local development

Use the Node.js version in [.nvmrc](.nvmrc). Run `npm ci` and `npm run dev`, then open the local address with the `/petrteply/` prefix.

- `npm run verify` checks Astro types, builds the static site and tests the generated files.
- `npm run preview` serves the production build.
- `npm run format` formats the source.

## Editing the profile

Edit both translations and the shared contact details in [profile.ts](src/profile.ts). Keep the existing section IDs so links to specific sections continue to work. The navigation, service descriptions and contact links work without JavaScript.

The [original portrait](public/portrait.jpg) supplies the profile metadata. The [hero cutout](src/assets/petr-teply.webp) is a black and white AI edit of that photo with the crop extended. Check the [sharing image](public/social.jpg) when changing the portrait or title.

The build uses local DM Sans files from Fontsource, automotive marks from Simple Icons and Natural Earth geography via world-atlas. The marks identify previous project experience. The site does not load fonts, maps or analytics from third-party servers.

## Publishing

[GitHub Actions](.github/workflows/pages.yml) verifies pull requests. The workflow publishes only the contents of `dist/` to GitHub Pages from `main`. Set the Pages source to GitHub Actions and keep the repository path in [astro.config.mjs](astro.config.mjs).

Each profile has its own canonical URL, reciprocal language links and structured data. The build also generates a [sitemap](https://majkey25.github.io/petrteply/sitemap.xml), a [plain text guide](https://majkey25.github.io/petrteply/llms.txt) and a [contact card](https://majkey25.github.io/petrteply/petr-teply.vcf).
