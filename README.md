# Stories Ink website

Astro + Tailwind site for Stories Ink, the participatory storytelling house. Deployed on Vercel.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # type-check + content validation + static build
```

- Brand and build rules: [`CLAUDE.md`](./CLAUDE.md)
- Items waiting on the owner: [`OPEN_ITEMS.md`](./OPEN_ITEMS.md)
- Add a book: drop a JSON file in `src/content/stories/` (see CLAUDE.md → "Adding a book").

## Deploying to Vercel
Import the repo in Vercel; the Astro preset is detected automatically (build `npm run build`, output `dist`). Set `SITE_URL` once the domain is confirmed.
