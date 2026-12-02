# Open items (Phase 0: inputs from the owner)

Everything here is **[C] To confirm**. The site builds without these: placeholders, `null` values and `published: false` keep unconfirmed details off the live site. Tick items off as they arrive, and note where each one goes in the code.

**Launch gate:** no unverified price, offer detail, testimonial or synopsis goes live.

## Catalogue → `src/content/stories/*.json`
- [x] Selar store: selar.com/storiesinkbooks
- [x] Ebi and Tòbí: English + French editions live on Selar at ₦5,000 / $5 (other languages show "Coming soon")
- [x] Free offer is now **Story Time** (selar.com/storytimeguide, ₦0), replacing Lami. Shown on For Families and in the FAQ.
- [x] Story Time is a **guide for parents** (not a story), so it isn't in the library; it's offered on For Families and in the FAQ
- [x] Lami: hidden from the site (`published: false`) until it returns
- [ ] The Festival of Many Hands: deactivated on Selar, so it shows "Coming soon" (awaiting the 14-spread republish)
- [x] **Covers** for Ebi and Tòbí: flattened from the owner's mockups (`src/assets/covers/`) The Lami cover in the Drive is the pre-rewrite edition, so it isn't used
- [ ] Which titles and editions are live on Selar, with each edition's **Selar URL**
- [ ] Prices per edition in **₦ and $** (Festival's ₦3,500 without audio is recorded but not verified, so it is not on the site)
- [ ] Owner-approved **synopsis** and **description** for each of the six launch titles
- [ ] Covers and 2–3 preview spreads per title
- [x] Excerpts + synopses (back-cover blurbs) for Ebi and Tòbí, from the EN PDFs in Drive › E-books (2 Dec 2026)
- [ ] **Excerpt per title** (remaining books): a sentence or three taken word for word from each book (the visionary's request, 2 Dec 2026). Goes in the story file's `excerpt` field; shows under the title on the story page and on the home page's featured story. Hidden until supplied.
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
- [x] **R.C photos**: three shots from the Drive's "RC model shots" folder are in use (welcoming, hand on chest, laughing). Cut-outs on a plain background, plus pointing/reading poses, would still help
- [ ] *Letter of the Day with R.C* YouTube links (→ `src/content/videos/`)
- [ ] R.C's capacities per facet (host, guide, Studios narrator, Live MC…). **On hold.**
- [x] R.C's full name: **Wishimilli Rajastanlatu Cyprian Orrevetanege** (gag: the rolled "rr" with a violent head shake)
- [ ] R.C's voice, catchphrases and backstory. **Pending.**
- [ ] **Final logo** (likely with R.C's face). **On hold.** It goes in `src/components/Logo.astro`.
- [ ] Founder story wording for Ahide Adum (Claude drafts, owner approves)
- [ ] Family/team photos (real, consented)

## Channels → `src/config/site.ts`
- [x] WhatsApp number: +234 805 851 7362
- [ ] WhatsApp Channel URL (optional)
- [x] Contact email: wearestoriesinc@gmail.com (**please double-check the spelling: "storiesinc" with a c**)
- [x] Instagram @wearestoriesink · YouTube @storiesink
- [ ] Selar store URL
- [x] Email provider: **Kit** (existing account). Setup steps and copy are in `docs/PHASE3_SETUP.md`
- [ ] Domain (storiesink.\*) and email routing → set `SITE_URL` in Vercel (until then Vercel's production address is used automatically)

## Accounts needed for later phases
- [x] Vercel project connected to the GitHub repo (Phase 1 deploy)
- [ ] **Kit:** API key, two forms, two sequences, two automations (`docs/PHASE3_SETUP.md` §1)
- [ ] **Resend:** verified domain, API key, from address, team email (§2). Needs the domain decided first.
- [ ] **Cloudflare Turnstile:** site key + secret key (§3)
- [ ] **Google Sheet** + service account (§4)
- [x] **Vercel Analytics** enabled (29 Nov 2026)
- [ ] Lami PDF hosted at a stable link for Kit Email 1

## Draft copy written in Phase 2 [P]: owner to approve or rewrite
- **Our Story:** the opening origin lines (a holding paragraph until the founder story is approved), "What we're building" (3 items) and "What we believe" (5 beliefs) → `src/pages/our-story.astro`
- **R.C descriptions** on Home ("The face of Stories Ink") and Studios, using only documented traits → `src/pages/index.astro`, `src/pages/studios.astro`
- **Live:** the five flow-step descriptions → `src/components/ExperienceFlow.astro`
- **FAQs:** 10 published drafts; 3 organisation answers (service area, lead time, day-of needs) are written as `[C]` and stay unpublished until confirmed → `src/content/faqs/`
- **Partnerships:** "What we bring" and "Who we work with" → `src/pages/partnerships.astro`
- **R.C's pick:** no book has an `rcPick` line yet. Add one per book once R.C's voice is settled.

## Draft copy written in Phase 3 [P]: owner to approve
- Kit emails: free-story welcome sequence (3 emails) and newsletter welcome (1 email) → `docs/PHASE3_SETUP.md`
- Resend emails: booking and partnership acknowledgements and team notifications → `src/lib/server/emails.ts`
- Form labels, the "isn't booked yet" lines and the thank-you pages
- [x] Reply timeframe: "within two days" (in the booking and partnership acknowledgement emails)

## Legal (Phase 4) → `src/pages/privacy.astro`, `terms.astro`, `digital-purchases.astro`
- [ ] **Review all three pages against the NDPA 2023** (ideally a lawyer), then set `legalReviewed: true` in `src/config/site.ts` to remove the draft notice
- [ ] Refund policy for e-books (the page currently says "contact us and we'll put it right", with no refund promise)
- [ ] Classroom / group use of e-books: allowed, or by arrangement? (currently "get in touch")
- [ ] How long enquiry records are kept (currently "as long as needed, then deleted")
- [ ] Booking deposit and cancellation terms (Terms says they are set out when a booking is confirmed)

## Launch switches
- [ ] Set `ALLOW_INDEXING=true` in Vercel (Production only) at launch, so search engines may index the site and robots.txt lists the sitemap
- [x] Vercel Analytics enabled

## Decisions made during the build (for the owner to see)
- **Email consent:** sign-ups go to Kit as confirmed subscribers after ticking an explicit consent box (no "confirm your email" step), the same way Kit's own WordPress plugin works. The free story arrives as the first email of the welcome sequence. Revisit with the NDPA legal review in Phase 4.
- **No-JavaScript fallback:** every form still works without JavaScript, landing on a static thank-you page.
- **Button colour:** Paper text on brand Laterite (#B85C38) is 4.22:1, just under the WCAG AA minimum of 4.5:1. Buttons use a deeper Laterite (#9A4A2B, 5.76:1). Brand Laterite stays for large type and accents.
- **Astro 5.18** is pinned (stable, well-known API). An upgrade to Astro 7 can happen later as its own task.
- `robots.txt` blocks all crawlers until launch (Phase 5 swaps it).
