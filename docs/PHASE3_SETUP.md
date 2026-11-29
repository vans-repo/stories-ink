# Phase 3 setup: accounts, settings and copy

The code is ready. Each service needs an account, a few settings, and (for Kit) some copy pasted in. Once a service is set up, add its values in **Vercel → Project → Settings → Environment Variables** (names below, also listed in `.env.example`), then redeploy.

Until a service is connected, its form says so honestly. A booking or partnership enquiry is only reported as received once it has reached the team inbox **or** the Google Sheet.

| Service | What it does | Copy needed? |
|---|---|---|
| **Kit** | Email list, the free *Lami* download, the welcome sequence | **Yes**: 1 form setup, 1 automation, 4 emails (below) |
| **Resend** | Booking + partnership emails (to you and to the visitor) | Already written in the code; please approve the wording (below) |
| **Cloudflare Turnstile** | Spam check on every form | No copy, settings only |
| **Google Sheet** | Enquiry log with statuses | Column headers only (below) |

---

## 1. Kit

> **Update (29 Nov 2026):** the free offer is now **Story Time**, free (₦0) in the Selar shop, replacing the email-gated *Lami*. The website links straight to Selar for it, so for now you only need the **Newsletter** form, sequence and automation below. The free-story form and sequence are kept for a future email-gated story; skip them for now.

### Settings
1. **API key:** Kit → Settings → Developer → *Add a new key* (v4). Copy it to `KIT_API_KEY`.
2. **Create two forms** (Grow → Landing Pages & Forms → *Create new* → Form, any style). The site uses its own form, so Kit's design never shows; Kit only needs the form as a container.
   - `Website: Free story (Lami)` → its number from the URL (`…/forms/1234567/edit`) goes in `KIT_FREE_STORY_FORM_ID`
   - `Website: Newsletter` → `KIT_NEWSLETTER_FORM_ID`
3. In **each** form's Settings → *Incentive*: **turn off "Send incentive email"**. The site sends people in as already-confirmed subscribers (they tick a consent box), and the download goes out through the sequence instead. This is the same way Kit's own WordPress plugin subscribes people.
4. **Upload the Lami PDF** somewhere with a stable link (Kit lets you attach a file in an email via the *Link → Upload file* button, or use a Selar free product link). You'll need that link in Email 1.
5. **Create two sequences** (Send → Sequences) with the copy below:
   - `Free story welcome`: 3 emails
   - `Newsletter welcome`: 1 email
6. **Create two automations** (Automate → Visual Automations → *New automation*):
   - Trigger **"Joins a form: Website: Free story (Lami)"** → action **"Subscribe to sequence: Free story welcome"**
   - Trigger **"Joins a form: Website: Newsletter"** → action **"Subscribe to sequence: Newsletter welcome"**
   - Turn both **Live**.
7. Sender details (Settings → Email): from name **Stories Ink**, a reply-to address you read, and your business address for the footer.
8. **Test it yourself** once deployed: sign up on `/families` with your own email. Email 1 should arrive within a few minutes. If it doesn't, check the automation is Live and the form ID is right.

### Copy: `Free story welcome` sequence (not needed while the free offer is Story Time on Selar; kept for later)

**Email 1: send immediately**

> **Subject:** Your free story: Lami and the Whispering Book
> **Preview text:** A girl, a library, and a riddle she can't solve alone.
>
> Hello {{ subscriber.first_name | default: "there" }},
>
> Here it is, as promised: **Lami and the Whispering Book**.
>
> **[Download the story →]** *(link to the PDF)*
>
> It's a story about a girl, a library, and a riddle she can't solve alone. It's made to be read aloud, so find a comfortable spot, take your time, and let your listener turn the pages.
>
> A small tip before you start: when a line repeats, pause before the end and let your child finish it. You'll be surprised how quickly they take over.
>
> Enjoy the story. We'll write again in a few days with a little more.
>
> The Stories Ink family

**Email 2: 3 days later**

> **Subject:** How to read a story so they join in
> **Preview text:** Three small things that turn listening into telling.
>
> Hello {{ subscriber.first_name | default: "there" }},
>
> At Stories Ink we believe a story is better when children are part of it. You don't need a stage or a special voice. Three small things do most of the work:
>
> **1. Leave a gap.** When a line comes round again, stop just before the last word and wait. Let them fill it in.
>
> **2. Ask, don't tell.** "What do you think she'll do?" invites them in. The answer doesn't need to be right.
>
> **3. Read it again.** Children love to return to a story they know. Each time, they'll say a little more of it with you.
>
> Some of our stories have a call-and-response built in. In *The Festival of Many Hands*, someone calls *"Who has hands?"* and everyone answers *"We have hands!"* Try it at the dinner table.
>
> The Stories Ink family

**Email 3: 7 days after Email 1**

> **Subject:** Welcome to the house
> **Preview text:** Books, R.C, and stories you can gather around.
>
> Hello {{ subscriber.first_name | default: "there" }},
>
> Stories Ink is a family-built storytelling house, with many ways into a story:
>
> **Books** for ages 0–12, many in English, Yorùbá, Igbo, Hausa, French, Arabic and Swahili, each its own complete edition. **[Explore the stories →]** *(site /stories)*
>
> **R.C**, the face of Stories Ink, hosts *Letter of the Day with R.C*. **[Watch with R.C →]** *(site /studios)*
>
> **Stories Ink Live** brings storytelling into the room for schools, libraries, celebrations and community events. **[Find out more →]** *(site /live)*
>
> We'll write now and then with new stories and things to try at home. Thank you for letting us into your inbox.
>
> The Stories Ink family

### Copy: `Newsletter welcome` sequence (1 email, send immediately)

> **Subject:** A little more story, coming your way
> **Preview text:** Thank you for joining us.
>
> Hello {{ subscriber.first_name | default: "there" }},
>
> Thank you for signing up. Every so often we'll send you new stories, read-alongs and the odd chant to try at home. Nothing more, and you can unsubscribe at any time.
>
> If you'd like to start now, there's something free waiting for you in our shop: **[Get Story Time free →]** *(selar.com/storytimeguide)*
>
> The Stories Ink family

*Notes:* the `{{ subscriber.first_name | default: "there" }}` tag is Kit's way of using the first name if we have one. The book line in Email 1 is drawn from the October rewrite; replace it with the approved synopsis once there is one.

---

## 2. Resend (booking and partnership emails)

### Settings
1. Create an account at resend.com → **Domains → Add domain** → your Stories Ink domain. Add the DNS records it shows (at your domain registrar) and wait for *Verified*. *(This needs the domain to be decided first.)*
2. **API Keys → Create** (sending access) → `RESEND_API_KEY`
3. `EMAIL_FROM` → e.g. `Stories Ink <hello@yourdomain>` (must be on the verified domain)
4. `TEAM_EMAIL` → who receives enquiry notifications, comma-separated for more than one person

### Copy already in the code (`src/lib/server/emails.ts`): please approve
- **To the person who booked**
  - **Subject:** "We've received your Stories Ink Live enquiry (SI-…)"
  - **Body:**
    - It thanks them.
    - It says clearly: **"Your date isn't booked yet. We'll read what you've shared, check our availability and come back to you with the details and a clear quote. Your booking is confirmed once we've both agreed."**
    - It repeats what they sent and invites them to reply with any changes.
    - It signs off "Until then, there's a story waiting. The Stories Ink family".
- **To a partnership enquirer**
  - **Subject:** "Thank you for reaching out to Stories Ink (SP-…)"
  - **Body:** "Your message has reached us, and we'll be in touch to talk it through", followed by a summary and the sign-off "Warmly, The Stories Ink family".
- **To your team:** a plain summary of the enquiry. Hitting *Reply* answers the enquirer directly.

**Open choice:** these emails promise a reply but no timeframe. If you'd like to commit to one (e.g. "within two working days"), tell me and I'll add it.

---

## 3. Cloudflare Turnstile (spam protection)

1. Free Cloudflare account → **Turnstile → Add widget**
2. Widget name: `Stories Ink website` · Hostnames: your Vercel address (`stories-ink.vercel.app` or the real domain) and `localhost` · Widget mode: **Managed**
3. Copy the **Site key** → `PUBLIC_TURNSTILE_SITE_KEY` and the **Secret key** → `TURNSTILE_SECRET_KEY`

No copy needed. Most visitors never see a challenge.

---

## 4. Google Sheet (enquiry log)

### The sheet
Create a Google Sheet (e.g. "Stories Ink enquiries") with two tabs, named **exactly** `Bookings` and `Partnerships`. Put these headers in row 1:

**Bookings:**
`Received` · `Ref` · `Name` · `Email` · `Phone` · `Organisation` · `Event type` · `Date` · `Location` · `Group size` · `Ages` · `Experience` · `Contact by` · `Details` · `Status` · `Notes`

**Partnerships:**
`Received` · `Ref` · `Name` · `Email` · `Phone` · `Organisation` · `Type` · `Timeline` · `Message` · `Status` · `Notes`

New rows arrive with Status **New**. Suggested dropdown for the Status column (Data → Data validation): `New · Contacted · Qualified · Quoted · Booked · Done · Not going ahead`.

The sheet ID is the long code in its URL (`docs.google.com/spreadsheets/d/`**`THIS-PART`**`/edit`) → `GOOGLE_SHEET_ID`.

### The robot account that writes to it
1. console.cloud.google.com → create a project (e.g. "stories-ink-site") → **APIs & Services → Enable APIs** → enable **Google Sheets API**
2. **IAM & Admin → Service Accounts → Create** (name: `website-forms`). No roles needed.
3. Open it → **Keys → Add key → JSON**. A file downloads. From it:
   - `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key` → `GOOGLE_PRIVATE_KEY` (paste the whole value including `-----BEGIN PRIVATE KEY-----`; the `\n` sequences are fine as they are)
4. In the Google Sheet → **Share** → paste the service account's email → **Editor**.

Keep the JSON file private; don't email it or put it in the repo.

---

## 5. Analytics
Vercel → Project → **Analytics → Enable**. Page views then appear with no cookies and no banner. The site also sends click events (Selar, WhatsApp, YouTube, form submissions), but Vercel only records custom events on a paid plan. If you want those on the free plan, Plausible is the alternative; tell me and I'll switch it on.
