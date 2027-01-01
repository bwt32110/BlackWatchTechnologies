"use client";
import { useEffect, useState, useTransition } from "react";
import { useApp } from "./Providers";
import { isPhone } from "./site";
import { safeNext } from "@/lib/safe";
import { LEGAL_VERSION } from "@/lib/legal";
import { GOOGLE_LOGIN } from "@/lib/flags";
import { readDraft } from "./DemoForm";
import { createClient } from "@/lib/supabase/client";
import { BackButton, Brand, LanguageButton } from "./Shell";
import { Icon } from "./icons";
import Link from "next/link";
import { Field } from "./forms";
import { AgreeBox } from "./Legal";
import { streetPhoto } from "./shops";

export function AuthForm({ mode, who, next = "", problem = false }) {
  let { tr } = useApp(),
    o = who === "student",
    s = o ? "/student/dashboard" : "/dashboard",
    a = safeNext(next, s),
    l = o ? "/student" : "",
    u = mode === "reset" ? s : o ? "/student" : "/",
    [c, setC] = useState({
      name: "",
      phone: "",
      email: "",
      password: "",
    }),
    [h, setH] = useState({}),
    [v, setV] = useState(false),
    [agree, setAgree] = useState(false),
    [N, setN] = useState(""),
    [f, y] = useTransition(),
    [_, set_] = useState(false);
  (useEffect(() => {
    let $ = mode === "signup" && !o ? readDraft() : null;
    $ &&
      setC((G) => ({
        ...G,
        name: $.name,
        phone: $.phone,
      }));
  }, [mode, o]),
    useEffect(() => {
      problem &&
        setH({
          all: tr(
            "That link has expired or was used before. Log in, or ask for a new link.",
            "লিংকটার মেয়াদ শেষ বা আগেই ব্যবহার হয়েছে। লগইন করুন, বা নতুন লিংক চান।",
          ),
        });
    }, [problem, tr]));
  let b = ($) => (G) => {
      (setC({
        ...c,
        [$]: G.target.value,
      }),
        setH({}));
    },
    x = ($ = "") => {
      let G = $.toLowerCase();
      return G.includes("invalid login")
        ? tr("The email or the password is not right.", "ইমেল বা পাসওয়ার্ড ঠিক নেই।")
        : G.includes("not confirmed")
          ? tr("Open the link in the email we sent you, then log in.", "আমাদের পাঠানো ইমেলের লিংকটা খুলুন, তার পরে লগইন করুন।")
          : G.includes("already registered")
            ? tr("This email already has an account. Log in instead.", "এই ইমেলে অ্যাকাউন্ট আছে। লগইন করুন।")
            : G.includes("rate") || G.includes("too many") || G.includes("seconds")
              ? tr("Too many tries. Wait a minute and try again.", "অনেকবার চেষ্টা হয়েছে। এক মিনিট পরে আবার করুন।")
              : G.includes("different from the old")
                ? tr("Pick a password you have not used here before.", "আগে ব্যবহার করেননি এমন পাসওয়ার্ড দিন।")
                : G.includes("session")
                  ? tr("The link has expired. Ask for a new one.", "লিংকের মেয়াদ শেষ। নতুন লিংক চান।")
                  : tr("That did not work. Check your internet and try again.", "হল না। ইন্টারনেট দেখে আবার চেষ্টা করুন।");
    },
    k = ($) => `${window.location.origin}/auth/callback?next=${encodeURIComponent($)}`,
    w = ($) => {
      $.preventDefault();
      let G = {},
        K = c.email.trim();
      (mode === "signup" && c.name.trim().length < 2 && (G.name = tr("Write your name.", "নাম লিখুন।")),
        mode === "signup" && c.phone && !isPhone(c.phone) && (G.phone = tr("Write a 10-digit number.", "১০ সংখ্যার নম্বর লিখুন।")),
        mode !== "reset" && !/^\S+@\S+\.\S+$/.test(K) && (G.email = tr("Write your full email address.", "পুরো ইমেল ঠিকানা লিখুন।")),
        mode !== "forgot" &&
          c.password.length < (mode === "login" ? 1 : 10) &&
          (G.password =
            mode === "login" ? tr("Write your password.", "পাসওয়ার্ড লিখুন।") : tr("Use at least 10 characters.", "অন্তত ১০টা অক্ষর দিন।")),
        mode === "signup" && !agree && (G.agree = tr("Tick the box to go on.", "এগোতে হলে টিক দিন।")),
        setH(G),
        !Object.keys(G).length &&
          (set_(true),
          y(async () => {
            try {
              let ce = createClient().auth;
              if (mode === "login") {
                let { error } = await ce.signInWithPassword({
                  email: K,
                  password: c.password,
                });
                if (error)
                  return setH({
                    all: x(error.message),
                  });
                window.location.replace(a);
                return;
              }
              if (mode === "signup") {
                let { data, error } = await ce.signUp({
                  email: K,
                  password: c.password,
                  options: {
                    emailRedirectTo: k(a),
                    data: {
                      full_name: c.name.trim(),
                      phone: c.phone.trim(),
                      role: who,
                      legal_version: LEGAL_VERSION,
                    },
                  },
                });
                if (error)
                  return setH({
                    all: x(error.message),
                  });
                data.session ? window.location.replace(a) : setN("confirm");
                return;
              }
              if (mode === "forgot") {
                let { error } = await ce.resetPasswordForEmail(K, {
                  redirectTo: k("/reset-password"),
                });
                if (error)
                  return setH({
                    all: x(error.message),
                  });
                setN("reset");
                return;
              }
              let { error } = await ce.updateUser({
                password: c.password,
              });
              if (error)
                return setH({
                  all: x(error.message),
                });
              setN("changed");
            } catch {
              setH({
                all: x(),
              });
            } finally {
              set_(false);
            }
          })));
    },
    T = async () => {
      setH({});
      let { error } = await createClient()
        .auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo: k(a),
          },
        })
        .catch(() => ({
          error: {
            message: "",
          },
        }));
      error &&
        setH({
          all: x(error.message),
        });
    },
    A = {
      login: o ? tr("Student log in", "ছাত্র লগইন") : tr("Client log in", "ক্লায়েন্ট লগইন"),
      signup: o ? tr("Make a student account", "ছাত্র অ্যাকাউন্ট খোলো") : tr("Make a client account", "ক্লায়েন্ট অ্যাকাউন্ট খুলুন"),
      forgot: tr("Forgot your password?", "পাসওয়ার্ড ভুলে গেছেন?"),
      reset: tr("Pick a new password", "নতুন পাসওয়ার্ড দিন"),
    }[mode],
    P = {
      login: o
        ? tr("Your course, your links and your certificate.", "তোমার কোর্স, লিংক আর সার্টিফিকেট।")
        : tr("Your work, the price and our notes in one place.", "আপনার কাজ, দাম আর আমাদের খবর, এক জায়গায়।"),
      signup: o
        ? tr("Then pick a course and start this week.", "তার পরে কোর্স বেছে এই সপ্তাহেই শুরু করো।")
        : tr("Follow your work from the first request to the finished software.", "প্রথম অনুরোধ থেকে তৈরি সফটওয়্যার পর্যন্ত, সব দেখতে পাবেন।"),
      forgot: tr("Write your email. We send a link to pick a new one.", "ইমেল লিখুন। নতুন পাসওয়ার্ডের লিংক পাঠাব।"),
      reset: tr("At least 10 characters.", "অন্তত ১০টা অক্ষর।"),
    }[mode],
    j = next ? `?next=${encodeURIComponent(next)}` : "",
    H = f || _;
  return (
    <div className="grid min-h-[100svh] md:grid-cols-[minmax(420px,1fr)_1.25fr]">
      <div className="order-2 flex flex-col px-5 pb-10 sm:px-10 md:order-1 md:px-12 md:py-6">
        <div className="hidden items-center justify-between md:flex">
          <span className="flex items-center gap-2">
            <BackButton to={u} words={true} className="-ml-3" />
            <Brand />
          </span>
          <LanguageButton />
        </div>
        <main className="mx-auto w-full max-w-[430px] flex-1 content-center pt-9 md:py-10">
          {N ? (
            <div className="a-rise" role="status">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-gold text-black">
                <Icon name={N === "changed" ? "check" : "mail"} size={26} />
              </span>
              <h1 className="t-1 mt-6 md:text-[2.9rem]">
                {N === "changed" ? tr("Your password is changed", "পাসওয়ার্ড বদলে গেছে") : tr("Look in your email", "ইমেলটা দেখুন")}
              </h1>
              <p className="t-lead mt-3 text-soft">
                {N === "changed"
                  ? tr("You are logged in.", "আপনি লগইন অবস্থায় আছেন।")
                  : tr(
                      `We sent a link to ${c.email.trim()}. If it is not there in a few minutes, look in spam.`,
                      `${c.email.trim()} ঠিকানায় একটা লিংক পাঠিয়েছি। কয়েক মিনিটে না পেলে spam দেখুন।`,
                    )}
              </p>
              <Link href={N === "changed" ? s : `${l}/login${j}`} className="btn btn-gold mt-7">
                {N === "changed" ? tr("Go to my page", "আমার পাতায় যান") : tr("Back to log in", "লগইনে ফিরুন")}
              </Link>
            </div>
          ) : (
            <>
              <h1 className="t-1 md:text-[2.9rem]">{A}</h1>
              <p className="t-lead mt-3 text-soft">{P}</p>
              {GOOGLE_LOGIN && (mode === "login" || mode === "signup") && (
                <>
                  <button type="button" onClick={T} className="btn btn-line mt-7 w-full bg-card">
                    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden={true}>
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.500 5.400 2.600 13.200l7.900 6.200C12.400 13.700 17.700 9.500 24 9.500z"
                      />
                      <path
                        fill="#4285F4"
                        d="M47 24.500c0-1.600-.1-3.100-.4-4.500H24v9h12.900c-.6 3-2.300 5.500-4.800 7.200l7.700 6C44.400 38 47 31.800 47 24.500z"
                      />
                      <path fill="#FBBC05" d="M10.500 28.600a14.500 14.500 0 0 1 0-9.200l-7.900-6.200a24 24 0 0 0 0 21.600l7.900-6.200z" />
                      <path
                        fill="#34A853"
                        d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.400-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-7.900 6.200C6.500 42.600 14.600 48 24 48z"
                      />
                    </svg>
                    {tr("Continue with Google", "Google দিয়ে ঢুকুন")}
                  </button>
                  <div className="my-6 flex items-center gap-4 text-faint">
                    <span className="h-px flex-1 bg-line" />
                    {tr("or with email", "বা ইমেল দিয়ে")}
                    <span className="h-px flex-1 bg-line" />
                  </div>
                </>
              )}
              <form
                noValidate={true}
                onSubmit={w}
                className={`grid gap-4 ${!GOOGLE_LOGIN || mode === "forgot" || mode === "reset" ? "mt-7" : ""}`}
              >
                {mode === "signup" && (
                  <>
                    <Field label={tr("Your name", "নাম")} error={h.name}>
                      {($) => <input {...$} className="field" autoComplete="name" maxLength={80} value={c.name} onChange={b("name")} />}
                    </Field>
                    <Field label={tr("Phone or WhatsApp", "ফোন বা WhatsApp")} error={h.phone}>
                      {($) => (
                        <input
                          {...$}
                          className="field"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          maxLength={18}
                          value={c.phone}
                          onChange={b("phone")}
                        />
                      )}
                    </Field>
                  </>
                )}
                {mode !== "reset" && (
                  <Field label={tr("Email", "ইমেল")} error={h.email}>
                    {($) => (
                      <input
                        {...$}
                        className="field"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        maxLength={160}
                        value={c.email}
                        onChange={b("email")}
                      />
                    )}
                  </Field>
                )}
                {mode !== "forgot" && (
                  <div>
                    <Field
                      label={mode === "reset" ? tr("New password", "নতুন পাসওয়ার্ড") : tr("Password", "পাসওয়ার্ড")}
                      error={h.password}
                      hint={mode === "signup" ? tr("At least 10 characters", "অন্তত ১০টা অক্ষর") : undefined}
                    >
                      {($) => (
                        <span className="relative block">
                          <input
                            {...$}
                            className="field pr-14"
                            type={v ? "text" : "password"}
                            autoComplete={mode === "login" ? "current-password" : "new-password"}
                            maxLength={72}
                            value={c.password}
                            onChange={b("password")}
                          />
                          <button
                            type="button"
                            onClick={() => setV(!v)}
                            aria-label={v ? tr("Hide password", "পাসওয়ার্ড লুকোন") : tr("Show password", "পাসওয়ার্ড দেখান")}
                            aria-pressed={v}
                            className="absolute right-1 top-1 grid h-11 w-11 place-items-center rounded-xl text-soft"
                          >
                            <Icon name={v ? "eyeoff" : "eye"} />
                          </button>
                        </span>
                      )}
                    </Field>
                    {mode === "login" && (
                      <p className="mt-2 text-right">
                        <Link className="link" href={`${l}/forgot-password`}>
                          {tr("Forgot password?", "পাসওয়ার্ড ভুলে গেছেন?")}
                        </Link>
                      </p>
                    )}
                  </div>
                )}
                {mode === "signup" && (
                  <AgreeBox
                    checked={agree}
                    onChange={(on) => {
                      setAgree(on);
                      setH({});
                    }}
                    error={h.agree}
                  />
                )}
                {mode === "login" && (
                  <p className="t-small text-soft">
                    {tr(
                      "The first time you log in, we ask you to agree to our privacy policy and terms.",
                      "প্রথমবার লগইনে প্রাইভেসি পলিসি আর শর্তে আপনার সম্মতি নিই।",
                    )}
                  </p>
                )}
                {h.all && (
                  <p role="alert" className="rounded-field bg-badbg px-4 py-3 font-semibold text-bad">
                    {h.all}
                  </p>
                )}
                <button className="btn btn-gold mt-1 w-full" disabled={H}>
                  {H
                    ? tr("One moment", "একটু দাঁড়ান")
                    : {
                        login: tr("Log in", "লগইন"),
                        signup: tr("Make my account", "অ্যাকাউন্ট খুলুন"),
                        forgot: tr("Send the link", "লিংক পাঠান"),
                        reset: tr("Save password", "পাসওয়ার্ড রাখুন"),
                      }[mode]}
                </button>
              </form>
              <p className="mt-7 text-soft">
                {mode === "login" && (
                  <>
                    {tr("New here? ", "প্রথমবার? ")}
                    <Link className="link text-ink" href={`${l}/signup${j}`}>
                      {tr("Make an account", "অ্যাকাউন্ট খুলুন")}
                    </Link>
                  </>
                )}
                {mode === "signup" && (
                  <>
                    {tr("Already have one? ", "আগে থেকেই আছে? ")}
                    <Link className="link text-ink" href={`${l}/login${j}`}>
                      {tr("Log in", "লগইন")}
                    </Link>
                  </>
                )}
                {mode === "forgot" && (
                  <Link className="link text-ink" href={`${l}/login`}>
                    {tr("Back to log in", "লগইনে ফিরুন")}
                  </Link>
                )}
              </p>
              {(mode === "login" || mode === "signup") && (
                <p className="mt-2">
                  <Link className="link text-ink" href={u}>
                    {o ? tr("Back to the courses", "কোর্সের পাতায় ফিরুন") : tr("Back to the website", "ওয়েবসাইটে ফিরুন")}
                  </Link>
                </p>
              )}
              {(mode === "login" || mode === "signup") && (
                <p className="mt-2 text-soft">
                  {o ? tr("Not a student? ", "ছাত্র নন? ") : tr("Are you a student? ", "আপনি কি ছাত্র? ")}
                  <Link className="link text-ink" href={o ? "/login" : "/student/login"}>
                    {o ? tr("Client log in", "ক্লায়েন্ট লগইন") : tr("Student log in", "ছাত্র লগইন")}
                  </Link>
                </p>
              )}
            </>
          )}
        </main>
      </div>
      <div className="relative order-1 h-[27svh] min-h-[190px] overflow-hidden md:order-2 md:m-3 md:h-auto md:rounded-sheet">
        <img
          src={streetPhoto(o ? "school" : "hardware")}
          alt=""
          width={844}
          height={1500}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[50%_22%] md:object-[50%_0%]"
        />
        <div className="absolute inset-x-3 top-3 md:hidden">
          <div className="glass flex items-center justify-between rounded-full p-1">
            <span className="flex items-center">
              <BackButton to={u} />
              <Brand />
            </span>
            <LanguageButton />
          </div>
        </div>
      </div>
    </div>
  );
}
