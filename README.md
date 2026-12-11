# Naufal Nujaimin · Portfolio

Personal portfolio of **Naufal Nujaimin**, ML Engineer & AI Researcher and Full-Stack Developer.
Master's in Information Sciences at Tohoku University (東北大学).

**Live site:** https://nfl-nujaimin.github.io

## Sections

- **Home**: introduction, links, CV download, tech stack and "What I do?"
- **Experience**: company tabs (Tohoku University, Willowglen, IntelliLabs AI, NXP)
- **Projects**: selected AI, machine learning and software projects
- **Education** and **Awards**
- **Contact**

## Tech

[Astro](https://astro.build) · React · Tailwind CSS · TypeScript, deployed to GitHub Pages with GitHub Actions.

## Editing content

Almost everything (text, jobs, projects, education, awards, links) lives in one file:

```
src/data/profile.ts
```

Other places:

| What | Where |
| --- | --- |
| CV file | `public/Naufal_Nujaimin_CV.pdf` |
| Project cover images | `public/projects/` |
| Tech-stack icons | `public/svg/` (from [Simple Icons](https://simpleicons.org), CC0) |
| Page title and share metadata | `src/layouts/Layout.astro` |
| Share preview image | `public/og.image.png` (1200×630) |

## Album and publications

- **Album:** put photos in `src/assets/album/<category>/`, named like `2024-11_UNITEN-convocation.jpg`. The folder name becomes a filter tab and the file name becomes the date and caption. See `src/assets/album/README.md`.
- **Publications:** add entries to `publications` in `src/data/profile.ts`.

Both sections stay hidden on the live site until they have content. `npm run dev` shows an example so you can see the layout.

## Light and dark mode

The site follows the visitor's system setting, and the button in the top-right corner switches it. Colours live as tokens at the top of `src/layouts/Layout.astro`.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check and build to dist/
```

## Deploy

Every push to `main` builds and deploys the site through `.github/workflows/deploy.yml`.
In the repository settings, **Pages → Build and deployment → Source** must be set to **GitHub Actions**.

## Credits

Design based on [Dark Minimal](https://github.com/Gothsec/dark-minimal) by Oscar Hernandez, used under the MIT License (see `LICENSE`).
