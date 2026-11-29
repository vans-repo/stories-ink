# Launch checklist (Phase 5)

Work top to bottom. Nothing here needs code unless it says so; ask Claude for anything marked **(Claude)**.

## 1. Content gate: nothing unverified goes live
- [ ] Every story shown has an owner-approved synopsis, or deliberately shows "A fuller introduction is on its way"
- [ ] Covers added for every book on the site **(Claude)**
- [ ] Every **Buy** button opens the right Selar product, in the right language, at the right price (₦ and $). Click each one.
- [ ] "Get Story Time free" opens the ₦0 product on Selar
- [ ] Draft copy approved or rewritten: Our Story, Live flow steps, Partnerships, FAQs, R.C descriptions (see `OPEN_ITEMS.md`)
- [ ] No testimonial, photo of children or event photo without written consent

## 2. Services connected (Vercel → Settings → Environment Variables, Production)
- [ ] Kit: `KIT_API_KEY`, `KIT_NEWSLETTER_FORM_ID` + newsletter sequence and automation live
- [ ] Turnstile: `PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` (add the real domain to the widget's hostnames)
- [ ] Google Sheet: `GOOGLE_SHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`; sheet shared with the service account
- [ ] Resend: domain verified, `RESEND_API_KEY`, `EMAIL_FROM`, `TEAM_EMAIL`
- [x] Vercel Analytics enabled
- [ ] Redeploy after adding variables

## 3. Test the forms end to end (on the Vercel preview)
- [ ] Booking enquiry → row in the **Bookings** tab, team email arrives, visitor acknowledgement arrives (says "within two days" and "isn't booked yet"); replying reaches both inboxes
- [ ] Partnership enquiry → **Partnerships** tab + both emails
- [ ] Newsletter sign-up → subscriber appears in Kit; welcome email arrives
- [ ] Each form with a wrong email shows a clear error; with JavaScript off still lands on a thank-you page
- [ ] WhatsApp buttons open a chat with +234 805 851 7362 and a pre-filled message

## 4. Devices and connection
- [ ] An Android phone and an iPhone: home, a story page, booking form
- [ ] Chrome DevTools "Slow 4G": home page usable within a few seconds
- [ ] Arabic edition labels read right-to-left

## 5. Legal
- [ ] Privacy, Terms and Digital purchases reviewed (ideally by a lawyer, against the NDPA 2023)
- [ ] Decisions made: refund policy, classroom use, record retention, deposit/cancellation terms
- [ ] Set `legalReviewed: true` in `src/config/site.ts` **(Claude)**

## 6. Domain and go-live
- [ ] Buy/choose the domain; add it in Vercel → Domains (HTTPS is automatic)
- [ ] Set `SITE_URL` to `https://<domain>` and `ALLOW_INDEXING=true` (Production only), then redeploy
- [ ] Check `https://<domain>/robots.txt` now allows crawling and lists the sitemap
- [ ] Google Search Console: add the domain, submit `/sitemap-index.xml`
- [ ] Share a link on WhatsApp to check the preview image appears

## 7. Distribution
- [ ] Instagram, YouTube and WhatsApp bios link to the site
- [ ] Selar product pages link back to their story pages
- [ ] Launch post
