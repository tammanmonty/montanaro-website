# Tamman Montanaro: Personal Website

> I like to build things.

This is the source for my personal website, where I introduce myself and share my projects and experience. The repo is also a record of how I work: the features, commits and pull requests behind the site.

## Status

In progress. The site is a single scrolling page with five sections: Home, About, Projects, Experience and Contact. The layout, navigation and light/dark colours are in place. Every section after Home still has placeholder text.

## Built with

- [Astro 7](https://astro.build) for pages and components
- [Tailwind CSS 4](https://tailwindcss.com) for styling
- [TypeScript](https://www.typescriptlang.org), using Astro's strict config
- ESLint and Prettier for linting and formatting

React is configured for future interactive components, but nothing uses it yet.

## How it works

Astro turns each file in `src/pages/` into a route. This site has one, `index.astro`, which places the section components inside `BaseLayout.astro`. The build outputs static HTML, and the mobile menu uses a native `<details>` element, so it needs no JavaScript.

```text
/
├── public/                    # Favicons
├── src/
│   ├── components/
│   │   ├── Navigation.astro   # Desktop and mobile navigation
│   │   ├── Sections.astro     # Shared wrapper for the sections below Hero
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── Projects.astro
│   │   ├── Experience.astro
│   │   └── Contact.astro
│   ├── layouts/
│   │   └── BaseLayout.astro   # HTML shell, metadata and navigation
│   ├── pages/
│   │   └── index.astro        # The / route
│   └── styles/
│       ├── global.css         # Light/dark tokens and base styles
│       └── palette.css        # Colour palette
└── astro.config.mjs           # React and Tailwind setup
```

## Run it locally

Requires Node.js 22.23.4 or newer.

```sh
git clone https://github.com/tammanmonty/montanaro-website.git
cd montanaro-website
npm install
npm run dev
```

The dev server runs at `http://localhost:4321` by default.

| Command                  | Action                                  |
| :----------------------- | :-------------------------------------- |
| `npm run dev`            | Start the dev server                    |
| `npm run build`          | Build the site to `dist/`               |
| `npm run preview`        | Preview the build locally               |
| `npm run lint`           | Check the code with ESLint              |
| `npm run format`         | Format files with Prettier              |
| `npx prettier --check .` | Check formatting without changing files |

## Workflow

I build changes on feature branches and merge them into `main` through pull requests. You can follow along in the [commit history](https://github.com/tammanmonty/montanaro-website/commits/main) and [pull requests](https://github.com/tammanmonty/montanaro-website/pulls?q=is%3Apr).

## Knowledge graph

Running `/graphify` in Claude Code (requires the graphify skill) generates a knowledge graph of this codebase in `graphify-out/`, which git ignores. Open `graphify-out/graph.html` to view it.

## Learn more

See the [Astro documentation](https://docs.astro.build).
