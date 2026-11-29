# Open items (Phase 0: inputs from the owner)

Everything here is **[C] To confirm**. The site builds without these: placeholders, `null` values and `published: false` keep unconfirmed details off the live site. Tick items off as they arrive, and note where each one goes in the code.

**Launch gate:** no unverified price, offer detail, testimonial or synopsis goes live.

## Catalogue → `src/content/stories/*.json`
- [ ] Which titles and editions are live on Selar, with each edition's **Selar URL**
- [ ] Prices per edition in **₦ and $** (Festival's ₦3,500 without audio is recorded but not verified, so it is not on the site)
- [ ] Owner-approved **synopsis** and **description** for each of the six launch titles
- [ ] Covers and 2–3 preview spreads per title
- [ ] Formats per title (ebook / print / audio / read-along). All six are seeded as `ebook` only.
- [ ] **Topics per title.** These were assigned as best guesses; please confirm:
  - Lami and the Whispering Book → literacy
  - The Festival of Many Hands → community
  - Tap Tap, Tòbí's Drum! → rhythm & rhyme
  - Ebi and the Mystery of the Missing Cloth → general fiction
  - When Baba Found His Smile Again → emotional awareness (Christmas)
  - Aunty Nene's Secret Recipe → community (Christmas)
- [ ] Age bands for the two Christmas titles (seeded as 6–8)
- [ ] Which languages exist for Lami, Festival and the Christmas titles (seeded as English only; Tòbí and Ebi have all seven)
- [ ] A chant or call-and-response line to feature for each title (only Festival's "Who has hands?" / "We have hands!" is documented)
- [ ] Lami's free-story delivery file (PDF) for the email-gated flow

## Stories Ink Live → `src/content/experiences/*.md`
- [ ] Approve the draft summaries for Story Celebration and Story Project (Story Gathering uses the scope's corrected line)
- [ ] Per offer: duration, ages, group size, service area, travel, equipment, lead time
- [ ] Pricing approach: price floor or "from" price, deposit and cancellation terms
- [ ] Story Project capacity (it shows "Let's talk" until confirmed)

## People & R.C → `src/components/RCHost.astro`, `/our-story`
- [ ] **R.C photo set**: welcoming, pointing, reading, laughing, hands clasped, ideally on a plain background for cut-outs
- [ ] *Letter of the Day with R.C* YouTube links (→ `src/content/videos/`)
- [ ] R.C's capacities per facet (host, guide, Studios narrator, Live MC…). **On hold.**
- [ ] R.C's full name, voice, catchphrases and backstory. **Pending.**
- [ ] **Final logo** (likely with R.C's face). **On hold.** It goes in `src/components/Logo.astro`.
- [ ] Founder story wording for Ahide Adum (Claude drafts, owner approves)
- [ ] Family/team photos (real, consented)

## Channels → `src/config/site.ts`
- [ ] WhatsApp **business** number (verified) and WhatsApp Channel URL
- [ ] Contact email address
- [ ] Instagram URL (verify @wearestoriesink) and YouTube channel URL
- [ ] Selar store URL
- [ ] Choose the email provider: **Brevo** or **MailerLite**
- [ ] Domain (storiesink.\*) and email routing → set `SITE_URL` in Vercel

## Accounts needed for later phases
- [x] Vercel project connected to the GitHub repo (Phase 1 deploy)
- [ ] Resend (transactional email), Cloudflare Turnstile (spam), Google Sheet + service account for the enquiry log (Phase 3)

## Draft copy written in Phase 2 [P]: owner to approve or rewrite
- **Our Story:** the opening origin lines (a holding paragraph until the founder story is approved), "What we're building" (3 items) and "What we believe" (5 beliefs) → `src/pages/our-story.astro`
- **R.C descriptions** on Home ("The face of Stories Ink") and Studios, using only documented traits → `src/pages/index.astro`, `src/pages/studios.astro`
- **Live:** the five flow-step descriptions → `src/components/ExperienceFlow.astro`
- **FAQs:** 10 published drafts; 3 organisation answers (service area, lead time, day-of needs) are written as `[C]` and stay unpublished until confirmed → `src/content/faqs/`
- **Partnerships:** "What we bring" and "Who we work with" → `src/pages/partnerships.astro`
- **R.C's pick:** no book has an `rcPick` line yet. Add one per book once R.C's voice is settled.

## Decisions made during the build (for the owner to see)
- **Button colour:** Paper text on brand Laterite (#B85C38) is 4.22:1, just under the WCAG AA minimum of 4.5:1. Buttons use a deeper Laterite (#9A4A2B, 5.76:1). Brand Laterite stays for large type and accents.
- **Astro 5.18** is pinned (stable, well-known API). An upgrade to Astro 7 can happen later as its own task.
- `robots.txt` blocks all crawlers until launch (Phase 5 swaps it).
