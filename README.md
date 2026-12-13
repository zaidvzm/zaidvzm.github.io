# zaidvzm.github.io
Portfolio built with Astro 7 and Tailwind CSS 4.

## Run locally (Node 22.23.4 or newer)
    npm install
    npm run dev      # http://localhost:4321

## Edit content
| What | Where |
|---|---|
| Name, headline, links, skills, experience, stats | `src/data/site.ts` |
| Case studies | `src/content/projects/*.md` (remove `sample: true` once real) |
| Blog posts | `src/content/blog/*.md` (`draft: true` hides a post) |
| Photo and favicon | `public/` |
| Colours and fonts | `src/styles/global.css` |

## Contact form
Get a free key at https://web3forms.com and paste it into `web3formsKey` in `src/data/site.ts`.

## Deploy
1. On GitHub: Settings → Pages → Source → **GitHub Actions**.
2. Remove the old `.html`, `style.css`, `script.js`, `Zaid.jpg` and `favicon.svg` files from the repo root.
3. Copy these files in (including the hidden `.github` folder), commit and push to `main`.
