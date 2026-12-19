# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Deploying

The site deploys to GitHub Pages at https://shannonheylmun.github.io/canekauthor/ through `.github/workflows/deploy.yml`, on every push to `main` (or manually from the Actions tab).

One-time setup:

- Pages on a private repository requires a paid GitHub plan (Pro, Team, or Enterprise). The published site is public either way.
- In the repository, open Settings → Pages and set Source to **GitHub Actions**.

Internal links must go through `url()` from `src/lib/url.ts` so they pick up the `base` path (`/canekauthor`). Plain `href="/read"` breaks on Pages. The dev server serves at `http://localhost:4321/canekauthor/`.

To switch to a custom domain: set `site` to the domain in `astro.config.mjs`, remove `base`, add `public/CNAME` containing the bare domain, and configure DNS per GitHub's custom domain docs.
