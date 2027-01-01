"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cameFrom, useApp } from "./Providers";
import { Icon, Logo, WhatsAppIcon } from "./icons";
import Link from "next/link";
import { Glass } from "./Glass";
import { CONTACT, NAV, waLink } from "./site";
import { SHOPS } from "./shops";

export function LanguageButton() {
  let { lang, setLang } = useApp();
  return (
    <button
      type="button"
      onClick={() => setLang(lang === "bn" ? "en" : "bn")}
      lang={lang === "bn" ? "en" : "bn"}
      className="grid min-h-[44px] min-w-[44px] place-items-center rounded-full px-3 font-semibold hover:bg-black/5 dark:hover:bg-white/10"
    >
      {lang === "bn" ? "English" : "বাংলা"}
    </button>
  );
}

export function ThemeButton() {
  let { theme, toggleTheme, tr } = useApp();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? tr("Light theme", "হালকা থিম") : tr("Dark theme", "গাঢ় থিম")}
      className="grid h-11 w-11 place-items-center rounded-full hover:bg-black/5 dark:hover:bg-white/10"
    >
      <Icon name={theme === "dark" ? "sun" : "moon"} size={20} />
    </button>
  );
}

export function Brand() {
  return (
    <Link
      href="/"
      className="flex min-h-[44px] items-center gap-2.5 rounded-full pr-2 text-[1.13rem] font-[680] tracking-[-.02em]"
      aria-label="BlackWatch Technologies"
    >
      <Logo /> <span>BlackWatch</span>
    </Link>
  );
}

export function BackButton({ to, words = false, className = "" }) {
  let { tr } = useApp(),
    i = useRouter();
  return (
    <button
      type="button"
      onClick={() => (cameFrom() ? i.back() : i.push(to))}
      aria-label={tr("Back", "ফিরে যান")}
      className={`flex h-11 min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full font-semibold hover:bg-black/5 dark:hover:bg-white/10 ${words ? "pl-2 pr-4" : ""} ${className}`}
    >
      <Icon name="left" />
      {words && tr("Back", "ফিরে যান")}
    </button>
  );
}

export function ScrollLink({ to, className, children }) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(r) => {
        let i = document.getElementById(to);
        i &&
          (r.preventDefault(),
          i.scrollIntoView({
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          }));
      }}
    >
      {children}
    </a>
  );
}

export function Header({ over = false }) {
  let { tr, l: n } = useApp(),
    r = usePathname() ?? "/",
    [i, setI] = useState(false),
    s = useRef(null);
  (useEffect(() => setI(false), [r]),
    useEffect(() => {
      if (!i) return;
      let c = (p) => {
        p.key === "Escape" && (setI(false), s.current?.focus());
      };
      return (
        document.addEventListener("keydown", c),
        (document.body.style.overflow = "hidden"),
        () => {
          (document.removeEventListener("keydown", c), (document.body.style.overflow = ""));
        }
      );
    }, [i]));
  let a = r.split("/").length > 2,
    l = r.startsWith("/student/") ? "/student" : r.startsWith("/work/") ? "/work" : "/",
    u = (c) => r === c || r.startsWith(`${c}/`);
  return (
    <header className={`no-print ${over ? "fixed" : "sticky"} inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5`} data-header={true}>
      <Glass className="mx-auto flex max-w-page items-center justify-between gap-2 p-1.5 pl-2.5" rim={16} push={40}>
        <span className="flex items-center">
          {a && <BackButton to={l} className="-ml-1 lg:hidden" />}
          <Brand />
        </span>
        <nav aria-label={tr("Main", "প্রধান")} className="hidden items-center lg:flex">
          {NAV.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              aria-current={u(c.href) ? "page" : undefined}
              className={`flex min-h-[44px] items-center rounded-full px-4 font-medium hover:bg-black/5 dark:hover:bg-white/10 ${u(c.href) ? "font-semibold underline decoration-[3px] underline-offset-[.42em] [text-decoration-color:#e0a800]" : ""}`}
            >
              {n(c.name)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-0.5">
          <span className="hidden lg:contents">
            <LanguageButton />
            <Link
              href="/login"
              className="flex min-h-[44px] items-center rounded-full px-4 font-medium hover:bg-black/5 dark:hover:bg-white/10"
            >
              {tr("Log in", "লগইন")}
            </Link>
          </span>
          <span className="lg:hidden">
            <LanguageButton />
          </span>
          <Link href="/contact" className="btn btn-gold btn-s ml-1 hidden sm:inline-flex">
            {tr("Book a free demo", "ফ্রি ডেমো নিন")}
          </Link>
          <button
            ref={s}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full lg:hidden"
            aria-expanded={i}
            aria-controls="menu"
            aria-label={i ? tr("Close menu", "মেনু বন্ধ") : tr("Open menu", "মেনু খুলুন")}
            onClick={() => setI(!i)}
          >
            <Icon name={i ? "close" : "menu"} />
          </button>
        </div>
      </Glass>
      {i && (
        <>
          <button
            type="button"
            tabIndex={-1}
            aria-hidden={true}
            className="a-fade fixed inset-0 -z-10 bg-black/30"
            onClick={() => setI(false)}
          />
          <nav
            id="menu"
            aria-label={tr("Main", "প্রধান")}
            className="glass a-rise mt-2 max-h-[calc(100svh-92px)] overflow-y-auto rounded-sheet p-3 [--g1:var(--card)] [--g2:var(--card)]"
          >
            {NAV.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                aria-current={u(c.href) ? "page" : undefined}
                className="t-2 flex min-h-[58px] items-center rounded-2xl px-4 font-[620] active:bg-mist"
              >
                {n(c.name)}
              </Link>
            ))}
            <div className="rule mx-4 my-2" />
            <div className="flex items-center justify-between pl-4 pr-1">
              <Link href="/login" className="flex min-h-[52px] items-center font-semibold">
                {tr("Client log in", "ক্লায়েন্ট লগইন")}
              </Link>
              <Link href="/student/login" className="flex min-h-[52px] items-center font-semibold">
                {tr("Student log in", "ছাত্র লগইন")}
              </Link>
              <ThemeButton />
            </div>
            <Link href="/contact" className="btn btn-gold mt-2 w-full">
              {tr("Book a free demo", "ফ্রি ডেমো নিন")}
            </Link>
          </nav>
        </>
      )}
    </header>
  );
}

export function Footer() {
  let { tr, l } = useApp();
  return (
    <footer className="no-print relative overflow-hidden bg-[#0b1233] text-white">
      <img
        src="/ride/night.webp"
        alt=""
        width={1800}
        height={540}
        loading="lazy"
        className="block h-[190px] w-full object-cover object-[36%_50%] sm:h-[340px]"
      />
      <div className="bg-gradient-to-b from-[#101a45] to-[#070b24] pb-10 pt-14">
        <div className="wrap grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="t-2 max-w-[16ch] font-[640] tracking-[-.02em]">
              {tr("Call us. A person picks up.", "ফোন করুন। একজন মানুষ ধরবেন।")}
            </p>
            <p className="mt-6 flex flex-col items-start gap-1 text-[1.2rem]">
              <a className="link [text-decoration-color:rgba(255,255,255,.35)]" href={CONTACT.phoneHref}>
                {CONTACT.phone}
              </a>
              <a className="link [text-decoration-color:rgba(255,255,255,.35)]" href={CONTACT.altHref}>
                {CONTACT.alt}
              </a>
              <a className="link break-all [text-decoration-color:rgba(255,255,255,.35)]" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </p>
            <a
              className="btn btn-gold mt-7"
              href={waLink(
                tr("Hello BlackWatch, I would like to know about your software.", "নমস্কার BlackWatch, আপনাদের সফটওয়্যার নিয়ে জানতে চাই।"),
              )}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon /> {tr("Message on WhatsApp", "WhatsApp-এ লিখুন")}
            </a>
          </div>
          <nav aria-label={tr("Software", "সফটওয়্যার")}>
            <h2 className="t-3 font-semibold">{tr("Software", "সফটওয়্যার")}</h2>
            <ul className="mt-3">
              {SHOPS.map((n) => (
                <li key={n.slug}>
                  <Link className="flex min-h-[38px] items-center text-white/80 hover:text-white" href={`/work/${n.slug}`}>
                    {l(n.short)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={tr("Company", "কোম্পানি")}>
            <h2 className="t-3 font-semibold">{tr("Company", "কোম্পানি")}</h2>
            <ul className="mt-3">
              {[
                ...NAV,
                {
                  href: "/hiring",
                  name: {
                    en: "Work with us",
                    bn: "আমাদের সঙ্গে কাজ",
                  },
                },
                {
                  href: "/privacy",
                  name: {
                    en: "Privacy policy",
                    bn: "প্রাইভেসি পলিসি",
                  },
                },
                {
                  href: "/terms",
                  name: {
                    en: "Terms of use",
                    bn: "ব্যবহারের শর্ত",
                  },
                },
                {
                  href: "/verify",
                  name: {
                    en: "Check a certificate",
                    bn: "সার্টিফিকেট যাচাই",
                  },
                },
                {
                  href: "/login",
                  name: {
                    en: "Client log in",
                    bn: "ক্লায়েন্ট লগইন",
                  },
                },
                {
                  href: "/student/login",
                  name: {
                    en: "Student log in",
                    bn: "ছাত্র লগইন",
                  },
                },
              ].map((n) => (
                <li key={n.href}>
                  <Link className="flex min-h-[38px] items-center text-white/80 hover:text-white" href={n.href}>
                    {l(n.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="wrap mt-12 flex flex-wrap items-center justify-between gap-4 text-[.95rem] text-white/75">
          <p>
            {tr(
              `BlackWatch Technologies, West Bengal. Owner: ${CONTACT.owner.en}. Udyam (MSME) ${CONTACT.udyam}`,
              `BlackWatch Technologies, পশ্চিমবঙ্গ। মালিক: ${CONTACT.owner.bn}। উদ্যম (MSME) ${CONTACT.udyam}`,
            )}
          </p>
          <div className="dark flex items-center">
            <LanguageButton />
            <ThemeButton />
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Shell({ children, over = false }) {
  let { tr } = useApp();
  return (
    <>
      <a href="#page" className="btn btn-ink fixed left-4 top-2 z-[60] -translate-y-24 focus:translate-y-0">
        {tr("Skip to the page", "মূল পাতায় যান")}
      </a>
      <Header over={over} />
      <main id="page">{children}</main>
      <Footer />
    </>
  );
}
