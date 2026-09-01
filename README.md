# BlackWatch Technologies — Website & Client Portal

**One web app containing the whole business.** The public website (Home, Services,
Work, Hiring, About, Contact) and the private client area (Login, Sign-up, Client
Portal, Admin Dashboard) are a single Next.js project on a single domain, sharing
one header, one design system and one Bengali/English translation layer.

Clients browse the site, click **Client login**, sign up, submit project requests
(with your starting price ranges) and track their history. You (the owner) get a
secure admin dashboard where every request lands and where you set status, quotes
and notes the client sees.

Built with **Next.js 14** (App Router) + **Supabase** (Postgres + Auth) +
**Tailwind CSS**. Runs free on **Vercel + Supabase** free tiers.

---

## What's inside

**Public website** — server-rendered, so it can actually rank in search:

- `/` Home · `/services` · `/work` (portfolio) · `/hiring` (careers) · `/about` · `/contact`
- Sticky header with the full nav plus a **Client login** button, and a mobile menu
- Every page fully bilingual (English / বাংলা) and animated with GSAP

**Private client area:**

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
- **Marketing copy, portfolio and stats** — `src/lib/site.ts` (every string bilingual).
- **Page layout** — one view per page in `src/components/site/views/`.

> **Header note:** the site header uses `position: sticky`, not `fixed`. Sticky keeps the
> bar in normal document flow, so it always reserves its own space and can never overlap
> the hero or page content — a failure mode `fixed` headers are prone to.

## Project structure

```
src/
  app/
    page.tsx            Home (public site)
    services/ work/     Public marketing pages
    hiring/ about/
    contact/
    login/ signup/      Auth pages
    dashboard/          Client portal (form + history)
    admin/              Admin pipeline
    auth/callback/      Email-confirmation handler
    actions/            Server actions (create/update project, sign out)
  components/           Portal UI (portal nav, project cards, forms)
    site/               Public site: SiteNav (sticky), SiteFooter, sections
      views/            One view component per marketing page
  lib/
    supabase/           Supabase clients (browser, server, middleware)
    data.ts             Services, prices, statuses, admin list
    site.ts             Marketing copy + portfolio, all bilingual
    motion.ts           GSAP helpers (useGsap, revealOnScroll, countUp)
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

**Single light theme.** The app uses one light lavender-and-cream theme — there is no dark
mode and no theme switch. Colours are CSS variables on `:root` in `src/app/globals.css`;
change a value once there and it updates everywhere. `tailwind.config.ts` maps them to
semantic names (`bg`, `surface`, `fg`, `muted`, `primary`, `line`, …) so classes like
`text-muted` and `bg-surface` stay readable.

**English / Bengali (বাংলা).** Every string in the app is bilingual. The EN / বাং switch sits
in the top bar; the choice is stored in a `bw_lang` cookie and read on the server, so the
page arrives already translated with no English flash. Bengali uses the Noto Sans Bengali
webfont, loaded alongside Plus Jakarta Sans.

- **UI strings** live in `src/lib/i18n.ts` — one `en` object and one `bn` object. Add a key
  to `en`, then the same key to `bn`. A missing Bengali string falls back to English rather
  than breaking.
- **Service names, prices and blurbs, and project statuses** live in `src/lib/data.ts`, each
  written as `{ en: "...", bn: "..." }`.
- **To add a third language:** add it to the `Lang` type and `LANGS` list in
  `src/lib/i18n.ts`, add a dictionary, and add the key to each `Loc` value in `data.ts`.

Projects are stored by **service key** (e.g. `web`) and **status key** (e.g.
`demo_scheduled`), never by English label — so a record renders correctly in either
language, and renaming a label never breaks existing data.

## Design system

A soft lavender-and-cream theme with a purple primary, white rounded cards and puffy cloud
dividers between sections.

- Colour tokens: `src/app/globals.css` (`:root`) — single light theme
- Tailwind maps them to semantic names in `tailwind.config.ts` (`bg`, `surface`, `fg`,
  `muted`, `primary`, `line`, …)
- Reusable classes: `.card`, `.btn` + `.btn-primary` / `.btn-ink` / `.btn-ghost`,
  `.field-input`, `.field-label`, `.chip`, `.pill`, `.h-display`
- Fonts: Plus Jakarta Sans (UI) + Noto Sans Bengali (Bengali glyphs)

## Motion (GSAP)

Animation is powered by **GSAP + ScrollTrigger**, wrapped in a small motion layer at
`src/lib/motion.ts` so components stay readable.

- `useGsap(setup, deps)` — runs your GSAP code inside a `gsap.context()` scoped to the
  component, so every tween and ScrollTrigger is reverted automatically on unmount (no
  leaks when navigating between pages).
- `revealOnScroll(elements, { stagger, y, start })` — fade-and-rise as elements scroll in.
- `countUp(element, value)` — animates the admin stat tiles up from zero.

**How elements are marked.** Anything animated carries a `data-anim="..."` attribute.
`globals.css` starts those at `opacity: 0` and GSAP reveals them, which is what makes the
entrances clean rather than flickering.

**Three safeguards** keep that from ever leaving content invisible:

1. `prefers-reduced-motion: reduce` — CSS forces every `[data-anim]` visible and the hook
   skips animating entirely.
2. If GSAP throws for any reason, the hook falls back to revealing everything.
3. An element sitting in the last sliver of the page can never cross a "top 88%" scroll
   trigger line (the page stops scrolling before that line reaches it). After layout
   settles, the hook detects any such unreachable element and reveals it. This is why the
   footer still fades in.

**What's animated:** the nav and hero run a staggered load timeline; sparkles float and
pulse on a loop; the cloud dividers drift on scroll-scrub; section headings, service cards
and step cards reveal in sequence; service cards lift on hover; the dashboard and admin
pages run their own entrance timelines; admin stat tiles count up.

To tune the feel, edit `EASE` and the durations in `src/lib/motion.ts` and the timelines in
`Landing.tsx`, `DashboardView.tsx`, `AdminView.tsx` and `AuthShell.tsx`.

---

© BlackWatch Technologies · Sole Proprietorship · Owner: Debjit Sarkar
Udyam UDYAM-WB-02-0058922 · West Bengal, India
