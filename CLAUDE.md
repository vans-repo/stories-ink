# Stories Ink website

The digital home of Stories Ink, a Nigerian, family-built **participatory storytelling house**. Families discover and return to stories here, and organisations discover, trust and book Stories Ink Live.

Stack: Astro 5 (static) + TypeScript + Tailwind CSS 4, hosted on Vercel. Content lives in `src/content/` (one file per story, experience, video or FAQ), validated by `src/content.config.ts`. Every unconfirmed item is tracked in `OPEN_ITEMS.md`.

## Commands
- `npm run dev`: local dev server
- `npm run build`: type-check, validate content, build, then add security headers to the Vercel output (`scripts/add-security-headers.mjs`). Must pass before every commit. Vercel's Build Command must be `npm run build`.
- Launch steps: `docs/LAUNCH_CHECKLIST.md`.

## Where things live
- Brand tokens (colours, fonts): `src/styles/global.css` (`@theme`). Don't hard-code hex values in components.
- Site settings (contact, WhatsApp, socials, Selar): `src/config/site.ts`. A value of `null` means unconfirmed, and components must hide the link.
- Shared vocabulary (age bands, ten topics, seven languages, formats): `src/config/vocab.ts`
- Logo: `src/components/Logo.astro` is a **placeholder**. The final logo (likely with R.C's face) is on hold, and it drops in here only.
- R.C: `src/components/RCHost.astro`. **Every** R.C appearance goes through this component. Large: photo cut-outs in `src/assets/rc/` (from the Drive folder "Stories Ink › RC model shots"; never use shots that show other people). Small/medium and the favicon: the owner's cartoon headshot (`rc-cartoon-head.png`). Pass `eager` for the R.C at the top of a page.
- Visual polish (unslop pass, 30 Nov 2026): sentence-case labels (no uppercase tracking), no italic for emphasis, no full stop on one-sentence headings, open hairline lists rather than rows of identical boxes.

## Adding a book
Add `src/content/stories/<slug>.json`. The slug becomes `/stories/<slug>`. Required fields: `title`, `ageBand`, `topics`. Rules:
- `synopsis` / `description` are **owner-approved text only**. Leave them `null` until approved; never invent them.
- An edition gets `available: true` only with a verified `selarUrl` (or `isFree`). The schema enforces this.
- Prices go in only once verified, in ₦ (`NGN`) and USD.
- Folklore books need `folklore.characters` + `folklore.note` ("Where this story comes from").

## Brand rules (non-negotiable)
**Voice:** a gifted family storyteller. Warm, not saccharine. Rhythmic, not rushed. Intelligent, not academic. Participatory, not broadcast-only.

**Never write:**
- "content", "educational product", "fun", "engaging", "fun and engaging"
- fear-based or urgent parent messaging; condescension
- culture as decoration
- claimed traction ("thousands of families"), invented testimonials or reviews
- Bible verses or faith lines, anywhere on the site
- an invented synopsis, price, duration, group size or founder detail. Use the placeholder instead.
- "Children's entertainment" (SEO keyword only, never visible copy)

**Pillars:** Gather · Feel · Participate · Return · Belong.
**Parent promise:** "Stories your child will want to return to — stories that make them feel, sing, respond, and belong."

**R.C** (the puppet, the face of the whole brand):
- House style is "R.C". His full name (confirmed 29 Nov 2026) is **Wishimilli Rajastanlatu Cyprian Orrevetanege**; R.C comes from Rajastanlatu Cyprian. Spell it exactly; use it sparingly (e.g. when introducing him). The gag: the "rr" in Orrevetanege is rolled comically long while he shakes his head violently ("O-rrrrrrr-evetanege"). That's for performance; on the page, don't script it unless the owner approves the wording.
- Describe only documented traits: warm, curious, opinionated, gently comic; golden-yellow puppet in an ankara shirt; host of *Letter of the Day with R.C*.
- Don't invent his voice, catchphrases, age or backstory, and don't put lines in his mouth that the owner hasn't approved.
- He appears across every section as host/guide. He may introduce or recommend a book ("R.C's pick") and appears in a book's end sections. **He is never a character inside story text.**
- His capacities per facet are unsettled, so use neutral "host" framing.

**Book characters** (Lami, Tòbí and the rest) get no character pages; crossover into other media is undecided.

**Photography:** real photos only for people and live work, with written consent. No stock photos of children. No AI images presented as real events. Book art for books.

## Design
- Colour roles: Paper background · Calabash alternate sections/cards · Ink text · Laterite accents and large type · `laterite-dark` for button fills and small links (true Laterite with Paper text is 4.22:1, under AA) · Palm secondary + footer · Harmattan small highlights only (2.58:1 on Paper, so never text) · R.C yellow sparingly, around R.C and Studios, never as a page background.
- Type: Poppins (UI, labels, buttons), Lora (`font-serif`: display + editorial), Andika (`font-read`: story excerpts, chant lines), Noto Naskh Arabic (anything `lang="ar"`, always with `dir="rtl"`).
- Speech-bubble motif (`.bubble`) for chant lines and R.C's lines.
- Mobile-first. Homepage under 1 MB on first load (162 KB at Phase 1). Ship no client JS unless needed; no carousels, no autoplay with sound, simple fades only.
- Lite YouTube embeds (thumbnail first).

## Forms (Phase 3)
- Pages are static; only `src/pages/api/*` run as Vercel functions (`prerender = false`).
- `/api/booking` and `/api/partnership` → Turnstile check → Google Sheet row + team email (Resend) → visitor acknowledgement. An enquiry is only reported as received if it reached the Sheet **or** the team inbox; otherwise the visitor gets an honest error.
- `/api/subscribe` → Kit (v4 API: upsert subscriber, add to form). Kit automations start the welcome sequences.
- Service code lives in `src/lib/server/`; every secret comes from env vars (`.env.example`). Never put a key in code.
- Forms ask adults for the minimum. Never add a field for a child's name, age or photo.
- Setup steps and email copy: `docs/PHASE3_SETUP.md`.

## SEO
- `BaseLayout` props: `title`, `description`, `ogImage`, `ogType`, `jsonLd[]`, `noindex`. Helpers in `src/lib/seo.ts`.
- JSON-LD: Organization + WebSite on home; Book + BreadcrumbList per story (offers only for verified Selar prices). Event schema only for real scheduled events.
- Indexing is off until `ALLOW_INDEXING=true` (robots.txt is generated by `src/pages/robots.txt.ts`).
- Accessibility bar: zero axe violations on all pages at phone and desktop width; Lighthouse mobile ≥ 90.

## Privacy & children
No accounts, no data collected from children. Forms never ask for a child's name or age. Legal pages need review against the Nigeria Data Protection Act 2023 before launch.

## Out of scope for launch
Children's accounts, games, memberships, custom cart, booking calendar, live chat/AI chatbot, blog, UGC, translated site interface (editions yes, UI no), character pages, heavy animation.
