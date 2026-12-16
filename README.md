# Portfolio

Personal portfolio site for John (Mickey) Miko: a resume tab plus one tab per project.

## Editing content

All text lives in `src/data/`; you rarely need to touch the components.

- `src/data/resume.ts`: resume (summary, skills, experience, projects, education)
- `src/data/projects.ts`: project tabs (Hardscapes, Cribbage, Dota) and the cards on the **More** tab
- `src/data/tabs.ts`: tab order

Adding an entry to `projects` in `projects.ts` creates a new tab automatically. Set `embedUrl` to show a live demo in a phone frame, and `status` to `live`, `offline` or `in-progress`.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # data/tab checks
npm run build    # type-check and build to dist/
```

## Tech

React 19, TypeScript, Vite, Material UI, React Router. Vitest for tests.

## Deployment

Static site. `vercel.json` and `netlify.toml` both build with `npm run build`, serve `dist/`, and rewrite all paths to `index.html` so links like `/hardscapes` work directly.
