# BlackWatch Technologies — Client Portal & Admin Dashboard

A real, deployable web app: clients sign up, submit project requests (with your
starting price ranges), and track their project history. You (the owner) get a
secure admin dashboard where every request lands and where you set status,
quotes and notes the client sees.

Built with **Next.js 16** (App Router) + **Supabase** (Postgres + Auth). Runs free on **Vercel + Supabase** free tiers.

---

## Where things are

- `src/look/` is the whole design: every page, the texts in both languages (`shops.js`, `services.js`, `courses.js`, `site.js`) and the toto ride (`Ride.jsx`, `rideEngine.js`).
- `src/app/` holds the addresses, the server actions and the styles (`site.css` is a finished stylesheet; add new rules at its end).
- `public/ride/` are the 3D street pictures, `public/screens/` the software's own screens.

## What's inside

- **Sign up / Sign in** — real accounts with email + password (Supabase Auth).
- **Client portal** (`/dashboard`) — a project-request form (name comes from the
  account, service picker with price ranges, and a **mandatory** project
  description), plus the client's full project history with live status.
- **Free-demo flow** — the form makes clear the price is a starting range and the
  final quote comes after a free demo.
- **Admin dashboard** (`/admin`) — every incoming project from every client, with
  filters and per-project controls to change status, add a quote and leave a note
  the client can read.
- **Security** — Postgres Row Level Security (RLS): clients can only ever see
  their own projects; only admins can see everything and change status.

---

## Prerequisites

- [Node.js](https://nodejs.org) 18.17 or newer
- A free [Supabase](https://supabase.com) account
- A free [Vercel](https://vercel.com) account (for deploying)

---

## Step 1 — Create a Supabase project

1. Go to <https://supabase.com> → **New project**.
2. Give it a name (e.g. `blackwatch-portal`) and a database password (save it).
3. Wait ~2 minutes for it to finish provisioning.

## Step 2 — Create the database tables

1. In your Supabase project, open **SQL Editor → New query**.
2. Open the file [`supabase/schema.sql`](./supabase/schema.sql) from this project,
   copy everything, paste it in, and press **Run**.
3. **Important:** near the top of that script, change the admin email:
   ```sql
   insert into public.admin_emails (email)
   values ('technologiesblackwatch@gmail.com')   -- ← your owner email
   ```
   Whoever signs up with this email automatically becomes the admin.

## Step 3 — Auth settings (quick start)

In Supabase → **Authentication → Providers → Email**:

- For the fastest start, turn **"Confirm email" OFF**. Then a new signup is logged
  in immediately. (You can turn it back on later for production — the app already
  handles the email-confirmation link via `/auth/callback`.)
- In **Authentication → URL Configuration**, set **Site URL** to
  `http://localhost:3000` for local dev. After you deploy, add your Vercel URL
  (e.g. `https://blackwatch-portal.vercel.app`) to **Redirect URLs** too.

## Step 4 — Get your API keys

In Supabase → **Project Settings → API**, copy:

- **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
- **anon / public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Then, in this project folder, copy `.env.local.example` to `.env.local` and fill
it in:

```bash
cp .env.local.example .env.local
```

```
NEXT_PUBLIC_SUPABASE_URL=https://YOURPROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...your-anon-key...
NEXT_PUBLIC_ADMIN_EMAILS=technologiesblackwatch@gmail.com
```

> `NEXT_PUBLIC_ADMIN_EMAILS` must match the email you put in `admin_emails` in
> Step 2. You can list several, comma-separated.

## Step 5 — Run it locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

1. Click **Get started** and sign up **with your owner email** — you'll become the
   admin.
2. You'll land on `/dashboard`. As admin you'll also see an **Admin** link → that's
   your pipeline at `/admin`.
3. To test the client side, sign up a second account with a different email and
   submit a project — then switch back to your admin account to see it arrive.

---

## Step 6 — Deploy to Vercel

1. Push this project to a GitHub repo (or use the Vercel CLI).
2. On <https://vercel.com> → **Add New → Project** → import the repo.
3. In the project's **Settings → Environment Variables**, add the same three
   variables from your `.env.local`.
4. Deploy. Vercel gives you a URL like `https://blackwatch-portal.vercel.app`.
5. Back in **Supabase → Authentication → URL Configuration**, set **Site URL** to
   that Vercel URL and add it under **Redirect URLs**.

That's it — your portal is live.

> **Custom domain:** In Vercel → Settings → Domains you can attach something like
> `portal.blackwatchtechnologies.in`. Remember to also add that domain to
> Supabase's Redirect URLs.

---

## Everyday use

- **New requests** show up under the **New requests** filter in `/admin`.
- Open a project → **Manage project** → set the status (New → In review → Free
  demo scheduled → Quote sent → Confirmed → In progress → Delivered), add a
  **Quoted price** after the demo, and write a **Note to client**.
- The client sees the updated status, quote and your note the next time they open
  their portal.
- A returning client sees all their past projects, so their history is always
  there when they come back for something new.

## Adding another admin later

```sql
insert into public.admin_emails(email) values ('teammate@example.com');
update public.profiles set role='admin' where email='teammate@example.com';
```
Also add the email to `NEXT_PUBLIC_ADMIN_EMAILS` in Vercel and redeploy.

---

## Customising

- **Prices & services** — edit `src/lib/data.ts` (the `SERVICES` array). One place,
  changes everywhere (portal form + landing page).
- **Statuses** — also in `src/lib/data.ts` (`STATUSES`).
- **Colours & fonts** — `tailwind.config.ts` and `src/app/globals.css`.
- **Copy** — the landing page is `src/app/page.tsx`.

## Project structure

```
src/
  app/
    page.tsx            Landing page
    login/ signup/      Auth pages
    dashboard/          Client portal (form + history)
    admin/              Admin pipeline
    auth/callback/      Email-confirmation handler
    actions/            Server actions (create/update project, sign out)
  components/           UI pieces (nav, cards, forms)
  lib/
    supabase/           Supabase clients (browser, server, middleware)
    data.ts             Services, prices, statuses, admin list
    types.ts            Shared types
supabase/schema.sql     Database tables + RLS (run once)
```

## A note on security

The real access rules live in the database (RLS policies in `schema.sql`), not
just the UI. Even if someone poked at the API directly, a client can only read or
write their own rows, and only admins can change project status. The
`NEXT_PUBLIC_ADMIN_EMAILS` variable only controls what the UI shows — the database
is the source of truth via the `admin_emails` table.


---

## Theme & language

**Dark / light switch.** Every page has a sun/moon toggle in the top bar. The choice is
stored in a `bw_theme` cookie and read on the server, so pages render in the right theme
immediately — no white flash on load. Colours are CSS variables defined in
`src/app/globals.css`: the light palette lives on `:root` and the dark palette on `.dark`.
Change a colour once there and it updates everywhere, in both themes.

**English / Bengali (বাংলা).** Every string in the app is bilingual. The EN / বাং switch is
next to the theme toggle; the choice is stored in a `bw_lang` cookie and also read on the
server, so the page arrives already translated. Bengali text uses the Noto Sans Bengali
webfont, loaded alongside Plus Jakarta Sans.

- **UI strings** live in `src/lib/i18n.ts` — one `en` object and one `bn` object. Add a key
  to `en`, then add the same key to `bn`. If a Bengali string is ever missing, the app
  falls back to English rather than breaking.
- **Service names, prices and blurbs, and project statuses** live in `src/lib/data.ts`,
  each written as `{ en: "...", bn: "..." }`.
- **To add a third language:** add it to the `Lang` type and the `LANGS` list in
  `src/lib/i18n.ts`, add a dictionary object, and add the matching key to each `Loc` value
  in `src/lib/data.ts`.

Projects are stored in the database by **service key** (e.g. `web`) and **status key**
(e.g. `demo_scheduled`), not by their English label — so the same record displays correctly
in either language, and renaming a label never breaks existing data.

## Design system

A soft lavender-and-cream theme with a purple primary, white rounded cards and puffy cloud
dividers between sections.

- Colour tokens: `src/app/globals.css` (`:root` = light, `.dark` = dark)
- Tailwind maps them to semantic names in `tailwind.config.ts` (`bg`, `surface`, `fg`,
  `muted`, `primary`, `line`, …) so `text-muted` or `bg-surface` work in both themes
- Reusable classes: `.card`, `.btn` + `.btn-primary` / `.btn-ink` / `.btn-ghost`,
  `.field-input`, `.field-label`, `.chip`, `.pill`, `.h-display`
- Fonts: Plus Jakarta Sans (UI) + Noto Sans Bengali (Bengali glyphs)

---

© BlackWatch Technologies · Sole Proprietorship · Owner: Debjit Sarkar
Udyam UDYAM-WB-02-0058922 · West Bengal, India

## Before this version goes live (January 2027)

1. **Run `supabase/2027-01-security.sql`** in Supabase → SQL Editor, after `schema.sql`. Do this first: the site checks for it, and the database rules protect you even before the new site is up. It deletes nothing and can be run again.
2. In Supabase → Authentication:
   - keep **Confirm email** on (an admin is recognised by a confirmed email),
   - set the minimum password length to 10 and turn on leaked-password protection,
   - put only your own addresses under **Redirect URLs**,
   - turn on CAPTCHA before you advertise the site.
3. Turn on two-step log-in for the Supabase, GitHub, hosting and admin Google accounts.
4. Have a lawyer read `src/lib/legal.ts`. When the meaning of those texts changes, change `LEGAL_VERSION`; everyone is then asked to agree again.

How a student moves: applies with a CV → an admin checks and sends a project brief → the student builds and sends the links → an admin approves → certificate.
