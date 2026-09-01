export type Lang = "en" | "bn";
export const LANGS: { key: Lang; label: string; short: string }[] = [
  { key: "en", label: "English", short: "EN" },
  { key: "bn", label: "বাংলা", short: "বাং" },
];

const en = {
  // brand / nav
  "brand.sub": "Technologies",
  "nav.signIn": "Sign in",
  "nav.getStarted": "Get started",
  "nav.openPortal": "Open your portal",
  "nav.goToPortal": "Go to portal",
  "nav.myPortal": "My portal",
  "nav.admin": "Admin",
  "nav.signOut": "Sign out",
  "nav.backToSite": "← Back to site",
  "nav.theme": "Theme",
  "nav.language": "Language",

  // landing
  "landing.eyebrow": "Client Portal · MSME-registered studio",
  "landing.h1a": "Request a project.",
  "landing.h1b": "See a free demo.",
  "landing.h1c": "Then decide.",
  "landing.sub":
    "Sign in to tell us what you want to build — an app, web app, SaaS, SEO, analytics or DevOps. We show you a working demo before you commit a rupee, and you track every project in one place.",
  "landing.ctaCreate": "Create your account",
  "landing.visitSite": "Visit main site",
  "landing.regNote": "Owner-led delivery · Free demo before you pay",
  "landing.servicesTitle": "What you can request",
  "landing.servicesSub": "Transparent starting prices. Final quote after your free demo.",
  "landing.howTitle": "How it works",
  "landing.startNow": "Start now — it's free to begin",
  "landing.step1": "Sign up",
  "landing.step1d": "Create your client account in under a minute.",
  "landing.step2": "Describe it",
  "landing.step2d": "Tell us the project and goals — the detail shapes the demo.",
  "landing.step3": "Free demo",
  "landing.step3d": "We build a demo and share the honest price range.",
  "landing.step4": "Confirm & track",
  "landing.step4d": "Approve it and follow progress right here in your portal.",

  // footer
  "footer.line1": "© {year} BlackWatch Technologies · Sole Proprietorship · Debjit Sarkar",
  "footer.line2": "Udyam UDYAM-WB-02-0058922 · West Bengal, India",
  "reg.chip": "Udyam · UDYAM-WB-02-0058922",

  // auth
  "auth.portal": "Client Portal",
  "auth.back": "← Back to site",
  "login.title": "Welcome back.",
  "login.sub": "Sign in to request a project or check on your existing work.",
  "login.email": "Email",
  "login.password": "Password",
  "login.signIn": "Sign in",
  "login.signingIn": "Signing in…",
  "login.newHere": "New here?",
  "login.createAccount": "Create an account",
  "signup.title": "Create your account.",
  "signup.sub": "Set up a client account to request projects and track them in one place.",
  "signup.fullName": "Full name",
  "signup.phone": "Phone",
  "signup.company": "Company",
  "signup.optional": "(optional)",
  "signup.passwordHint": "At least 6 characters",
  "signup.create": "Create account",
  "signup.creating": "Creating account…",
  "signup.have": "Already have an account?",
  "signup.checkInbox": "Check your inbox.",
  "signup.checkInboxSub":
    "We sent a confirmation link to your email. Click it to activate your account, then sign in.",
  "signup.sentTo": "Confirmation sent to",
  "signup.goSignIn": "Go to sign in",

  // dashboard
  "dash.eyebrow": "Your portal",
  "dash.hello": "Hello, {name}.",
  "dash.sub":
    "Start a new project or check where your existing ones stand. Every project starts with a free demo — you only confirm once you've seen it.",
  "dash.yourProjects": "Your projects",
  "dash.total": "total",
  "dash.empty":
    "No projects yet. Submit your first request and it'll appear here with live status updates.",

  // request form
  "form.eyebrow": "New request",
  "form.title": "Tell us what you want to build.",
  "form.sub":
    "Pick a service, describe the project, and we'll come back with a free demo before anything is confirmed.",
  "form.whichService": "Which service do you need?",
  "form.priceNote":
    "Starting price for {service}: {price}. Final price is confirmed after a free demo — you only commit once you've seen it.",
  "form.projectTitle": "Project title",
  "form.projectTitlePh": "e.g. Booking website for my restaurant",
  "form.describe": "Describe your project",
  "form.required": "*required",
  "form.describePh":
    "What are you trying to build? Who is it for? Any features, references, timeline or budget in mind? The more you tell us, the sharper our demo and quote will be.",
  "form.describeHint":
    "We can't judge complexity from a title alone — this is where you help us understand the real scope.",
  "form.submit": "Submit project request",
  "form.submitting": "Submitting…",
  "form.success": "Request submitted — we'll be in touch to arrange your free demo.",

  // project cards
  "card.est": "Est.",
  "card.quote": "Quote",
  "card.noteFrom": "Note from BlackWatch",

  // admin
  "admin.eyebrow": "Admin · Incoming projects",
  "admin.title": "Project pipeline",
  "admin.sub":
    "Every request clients submit lands here. Update the status, add a quote after the demo, and leave notes the client sees in their portal.",
  "admin.newRequests": "New requests",
  "admin.active": "Active",
  "admin.delivered": "Delivered",
  "admin.total": "Total",
  "admin.all": "All",
  "admin.manage": "Manage project",
  "admin.close": "Close",
  "admin.status": "Status",
  "admin.quotedPrice": "Quoted price",
  "admin.quotedPh": "e.g. ₹18,500 (one-time)",
  "admin.noteToClient": "Note to client (visible in their portal)",
  "admin.notePh": "e.g. Demo booked for Fri 4pm. Scope covers 5 pages + booking form.",
  "admin.save": "Save changes",
  "admin.saving": "Saving…",
  "admin.saved": "Saved ✓",
  "admin.none": "No projects yet.",
  "admin.noneFiltered": "No projects with this status.",

  // errors
  "err.signedIn": "You must be signed in.",
  "err.chooseService": "Please choose a service.",
  "err.title": "Please give your project a short title.",
  "err.description": "Please describe your project in a bit more detail (at least 20 characters).",
  "err.notAuthorised": "Not authorised.",
  "err.missingId": "Missing project id.",
  "err.generic": "Something went wrong. Please try again.",
};

export type Key = keyof typeof en;

const bn: Partial<Record<Key, string>> = {
  "brand.sub": "টেকনোলজিস",
  "nav.signIn": "সাইন ইন",
  "nav.getStarted": "শুরু করুন",
  "nav.openPortal": "আপনার পোর্টাল খুলুন",
  "nav.goToPortal": "পোর্টালে যান",
  "nav.myPortal": "আমার পোর্টাল",
  "nav.admin": "অ্যাডমিন",
  "nav.signOut": "সাইন আউট",
  "nav.backToSite": "← সাইটে ফিরুন",
  "nav.theme": "থিম",
  "nav.language": "ভাষা",

  "landing.eyebrow": "ক্লায়েন্ট পোর্টাল · MSME নিবন্ধিত স্টুডিও",
  "landing.h1a": "প্রজেক্ট রিকোয়েস্ট করুন।",
  "landing.h1b": "ফ্রি ডেমো দেখুন।",
  "landing.h1c": "তারপর সিদ্ধান্ত নিন।",
  "landing.sub":
    "আপনি কী তৈরি করতে চান আমাদের জানাতে সাইন ইন করুন — অ্যাপ, ওয়েব অ্যাপ, SaaS, SEO, অ্যানালিটিক্স বা DevOps। এক টাকাও খরচ করার আগে আমরা আপনাকে কাজ করা ডেমো দেখাই, আর আপনি প্রতিটি প্রজেক্ট এক জায়গা থেকে ট্র্যাক করতে পারেন।",
  "landing.ctaCreate": "অ্যাকাউন্ট তৈরি করুন",
  "landing.visitSite": "মূল ওয়েবসাইট দেখুন",
  "landing.regNote": "মালিক-পরিচালিত ডেলিভারি · টাকা দেওয়ার আগে ফ্রি ডেমো",
  "landing.servicesTitle": "আপনি যা চাইতে পারেন",
  "landing.servicesSub": "স্বচ্ছ শুরুর দাম। ফ্রি ডেমোর পরে চূড়ান্ত কোটেশন।",
  "landing.howTitle": "কীভাবে কাজ করে",
  "landing.startNow": "এখনই শুরু করুন — শুরু করা বিনামূল্যে",
  "landing.step1": "সাইন আপ",
  "landing.step1d": "এক মিনিটেরও কম সময়ে আপনার ক্লায়েন্ট অ্যাকাউন্ট তৈরি করুন।",
  "landing.step2": "বিবরণ দিন",
  "landing.step2d": "প্রজেক্ট ও লক্ষ্য জানান — যত বিস্তারিত, ডেমো তত নিখুঁত।",
  "landing.step3": "ফ্রি ডেমো",
  "landing.step3d": "আমরা ডেমো বানিয়ে সৎ দামের পরিসর জানাই।",
  "landing.step4": "কনফার্ম ও ট্র্যাক",
  "landing.step4d": "অনুমোদন দিন এবং এখানেই অগ্রগতি দেখুন।",

  "footer.line1": "© {year} BlackWatch Technologies · একক মালিকানা · দেবজিৎ সরকার",
  "footer.line2": "উদ্যম UDYAM-WB-02-0058922 · পশ্চিমবঙ্গ, ভারত",
  "reg.chip": "উদ্যম · UDYAM-WB-02-0058922",

  "auth.portal": "ক্লায়েন্ট পোর্টাল",
  "auth.back": "← সাইটে ফিরুন",
  "login.title": "আবার স্বাগতম।",
  "login.sub": "প্রজেক্ট রিকোয়েস্ট করতে বা চলমান কাজ দেখতে সাইন ইন করুন।",
  "login.email": "ইমেল",
  "login.password": "পাসওয়ার্ড",
  "login.signIn": "সাইন ইন",
  "login.signingIn": "সাইন ইন হচ্ছে…",
  "login.newHere": "নতুন এখানে?",
  "login.createAccount": "অ্যাকাউন্ট তৈরি করুন",
  "signup.title": "আপনার অ্যাকাউন্ট তৈরি করুন।",
  "signup.sub": "প্রজেক্ট রিকোয়েস্ট ও ট্র্যাক করতে একটি ক্লায়েন্ট অ্যাকাউন্ট খুলুন।",
  "signup.fullName": "পুরো নাম",
  "signup.phone": "ফোন",
  "signup.company": "কোম্পানি",
  "signup.optional": "(ঐচ্ছিক)",
  "signup.passwordHint": "কমপক্ষে ৬ অক্ষর",
  "signup.create": "অ্যাকাউন্ট তৈরি করুন",
  "signup.creating": "তৈরি হচ্ছে…",
  "signup.have": "ইতিমধ্যে অ্যাকাউন্ট আছে?",
  "signup.checkInbox": "আপনার ইনবক্স দেখুন।",
  "signup.checkInboxSub":
    "আমরা আপনার ইমেলে একটি কনফার্মেশন লিঙ্ক পাঠিয়েছি। অ্যাকাউন্ট চালু করতে সেটিতে ক্লিক করুন, তারপর সাইন ইন করুন।",
  "signup.sentTo": "কনফার্মেশন পাঠানো হয়েছে",
  "signup.goSignIn": "সাইন ইনে যান",

  "dash.eyebrow": "আপনার পোর্টাল",
  "dash.hello": "নমস্কার, {name}।",
  "dash.sub":
    "নতুন প্রজেক্ট শুরু করুন বা চলমান প্রজেক্টের অবস্থা দেখুন। প্রতিটি প্রজেক্ট শুরু হয় ফ্রি ডেমো দিয়ে — দেখে তবেই কনফার্ম করবেন।",
  "dash.yourProjects": "আপনার প্রজেক্ট",
  "dash.total": "মোট",
  "dash.empty":
    "এখনও কোনও প্রজেক্ট নেই। প্রথম রিকোয়েস্ট পাঠান, এখানেই লাইভ স্ট্যাটাস দেখতে পাবেন।",

  "form.eyebrow": "নতুন রিকোয়েস্ট",
  "form.title": "আপনি কী বানাতে চান বলুন।",
  "form.sub":
    "একটি সার্ভিস বাছুন, প্রজেক্টের বিবরণ দিন — কনফার্ম করার আগে আমরা ফ্রি ডেমো দেখাব।",
  "form.whichService": "আপনার কোন সার্ভিসটি দরকার?",
  "form.priceNote":
    "{service}-এর শুরুর দাম: {price}। ফ্রি ডেমোর পরে চূড়ান্ত দাম নির্ধারিত হয় — দেখে তবেই কমিট করবেন।",
  "form.projectTitle": "প্রজেক্টের শিরোনাম",
  "form.projectTitlePh": "যেমন: আমার রেস্টুরেন্টের বুকিং ওয়েবসাইট",
  "form.describe": "আপনার প্রজেক্টের বিবরণ দিন",
  "form.required": "*আবশ্যক",
  "form.describePh":
    "আপনি কী তৈরি করতে চান? কাদের জন্য? কোনও ফিচার, রেফারেন্স, সময়সীমা বা বাজেট মাথায় আছে? যত বেশি জানাবেন, আমাদের ডেমো ও কোটেশন তত নিখুঁত হবে।",
  "form.describeHint":
    "শুধু শিরোনাম দেখে জটিলতা বোঝা যায় না — এখানেই আসল স্কোপ বুঝতে আমাদের সাহায্য করুন।",
  "form.submit": "প্রজেক্ট রিকোয়েস্ট পাঠান",
  "form.submitting": "পাঠানো হচ্ছে…",
  "form.success": "রিকোয়েস্ট জমা হয়েছে — ফ্রি ডেমোর সময় ঠিক করতে আমরা যোগাযোগ করব।",

  "card.est": "আনুমানিক",
  "card.quote": "কোটেশন",
  "card.noteFrom": "BlackWatch-এর নোট",

  "admin.eyebrow": "অ্যাডমিন · আগত প্রজেক্ট",
  "admin.title": "প্রজেক্ট পাইপলাইন",
  "admin.sub":
    "ক্লায়েন্টদের পাঠানো প্রতিটি রিকোয়েস্ট এখানে আসে। স্ট্যাটাস আপডেট করুন, ডেমোর পরে কোটেশন দিন, আর ক্লায়েন্টের পোর্টালে দেখা যাবে এমন নোট লিখুন।",
  "admin.newRequests": "নতুন রিকোয়েস্ট",
  "admin.active": "চলমান",
  "admin.delivered": "ডেলিভার্ড",
  "admin.total": "মোট",
  "admin.all": "সব",
  "admin.manage": "প্রজেক্ট ম্যানেজ করুন",
  "admin.close": "বন্ধ করুন",
  "admin.status": "স্ট্যাটাস",
  "admin.quotedPrice": "কোটেশন দাম",
  "admin.quotedPh": "যেমন: ₹18,500 (এককালীন)",
  "admin.noteToClient": "ক্লায়েন্টের জন্য নোট (তাদের পোর্টালে দেখা যাবে)",
  "admin.notePh": "যেমন: শুক্রবার বিকেল ৪টায় ডেমো। স্কোপে ৫টি পেজ + বুকিং ফর্ম।",
  "admin.save": "পরিবর্তন সেভ করুন",
  "admin.saving": "সেভ হচ্ছে…",
  "admin.saved": "সেভ হয়েছে ✓",
  "admin.none": "এখনও কোনও প্রজেক্ট নেই।",
  "admin.noneFiltered": "এই স্ট্যাটাসে কোনও প্রজেক্ট নেই।",

  "err.signedIn": "আপনাকে সাইন ইন করতে হবে।",
  "err.chooseService": "অনুগ্রহ করে একটি সার্ভিস বাছুন।",
  "err.title": "প্রজেক্টের একটি ছোট শিরোনাম দিন।",
  "err.description": "অনুগ্রহ করে প্রজেক্টটি আরও একটু বিস্তারিত লিখুন (কমপক্ষে ২০ অক্ষর)।",
  "err.notAuthorised": "অনুমতি নেই।",
  "err.missingId": "প্রজেক্ট আইডি পাওয়া যায়নি।",
  "err.generic": "কিছু একটা ভুল হয়েছে। আবার চেষ্টা করুন।",
};

const DICT: Record<Lang, Partial<Record<Key, string>>> = { en, bn };

export function translate(
  lang: Lang,
  key: Key,
  vars?: Record<string, string | number>,
): string {
  let s = DICT[lang]?.[key] ?? en[key] ?? (key as string);
  if (vars) {
    for (const k of Object.keys(vars)) {
      s = s.split("{" + k + "}").join(String(vars[k]));
    }
  }
  return s;
}

// Maps a server-action error code onto a translation key.
export const ERROR_KEYS: Record<string, Key> = {
  NOT_SIGNED_IN: "err.signedIn",
  CHOOSE_SERVICE: "err.chooseService",
  TITLE_REQUIRED: "err.title",
  DESCRIPTION_SHORT: "err.description",
  NOT_AUTHORISED: "err.notAuthorised",
  MISSING_ID: "err.missingId",
  GENERIC: "err.generic",
};
