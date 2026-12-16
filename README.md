# Portfolio

Personal portfolio site for John (Mickey) Miko: a resume tab plus one tab per project.

## Editing content

All text lives in `src/data/`; you rarely need to touch the components.

- `src/data/resume.ts`: resume (summary, skills, experience, projects, education)
- `src/data/projects.ts`: project tabs (Hardscapes, Cribbage, Dota) and the cards on the **More** tab
- `src/data/tabs.ts`: tab order

Adding an entry to `projects` in `projects.ts` creates a new tab automatically. Set `embedUrl` to show the live web app at the top of the page (description below it), and `status` to `live`, `offline` or `in-progress`.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # data/tab checks and Dota scoring tests
npm run build    # type-check and build to dist/
```

## Dota Game Finder

The Dota tab's "Find interesting games" button runs entirely in the browser: `src/dota/opendota.ts`
queries the free OpenDota API and `src/dota/scoring.ts` scores the matches. The scoring is a
port of the Python backend in the `dota` repo; `src/dota/scoring.test.ts` checks it against
Python's results for 1,000 saved matches. To regenerate that sample (needs `../dota/dota_back`
and its virtualenv), save an explorer response with the `teamfights` and `objectives` columns and
the `/api/teams` response, then run:

```bash
../dota/dota_back/.venv/Scripts/python.exe scripts/dota_parity/generate_fixture.py matches.json teams.json
```

## Tech

React 19, TypeScript, Vite, Material UI, React Router. Vitest for tests.

## Deployment

Static site. `vercel.json` and `netlify.toml` both build with `npm run build`, serve `dist/`, and rewrite all paths to `index.html` so links like `/hardscapes` work directly.
