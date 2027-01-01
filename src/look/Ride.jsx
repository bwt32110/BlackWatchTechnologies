"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "./Providers";
import Link from "next/link";
import { Glass } from "./Glass";
import { SHOPS } from "./shops";
import { Icon } from "./icons";
import { SNOW } from "./site";

export const NIGHT_STOPS = [6, 7];

export function StopPanel({ s: t, first }) {
  let { tr, l, lang } = useApp(),
    o = (lang === "bn" && t.coverBn) || t.cover,
    s = (lang === "bn" && t.phoneBn) || t.phone;
  return (
    <div
      data-panel={true}
      className="glass w-full max-w-[540px] rounded-sheet p-3.5 will-change-transform sm:p-5 md:w-[43vw] md:max-w-[570px]"
    >
      <figure className="relative">
        {s && (
          <img
            src={t.close ? l(t.close) : s}
            alt={l(t.shots.find((a) => a.tall)?.alt ?? t.name)}
            width={640}
            height={1385}
            loading={first ? "eager" : "lazy"}
            className={`screen min-h-[128px] md:hidden ${t.close ? "h-[28svh] max-h-[330px] bg-white object-contain" : "h-[24svh] max-h-[300px] object-cover"}`}
            style={{
              objectPosition: t.peek ?? "50% 0%",
            }}
          />
        )}
        <img
          src={o}
          alt={l(t.shots[0].alt)}
          width={1440}
          height={900}
          loading={first ? "eager" : "lazy"}
          className={`screen max-h-[44svh] object-cover object-top ${s ? "hidden md:block" : "h-[24svh] md:h-auto"}`}
        />
        {s && (
          <div data-phone={true} className="phone absolute -left-[84px] bottom-[2px] hidden w-[124px] xl:block">
            <img src={s} alt="" width={640} height={1385} loading="lazy" />
          </div>
        )}
      </figure>
      <div className="px-1.5 pb-1 pt-4 sm:pt-5">
        <h2 className="t-2 md:text-[2.3rem]">{l(t.name)}</h2>
        <p className="glass-soft mt-2 leading-snug md:text-[1.13rem]">{l(t.line)}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2 sm:gap-3">
          <Link href={`/contact?need=${t.slug}`} className="btn btn-gold max-sm:min-h-[46px] max-sm:flex-1 max-sm:px-3">
            {t.slug === "custom" ? tr("Tell us about it", "আমাদের বলুন") : tr("Book a demo", "ডেমো নিন")}
          </Link>
          <Link
            href={`/work/${t.slug}#screens`}
            className="btn max-sm:min-h-[46px] max-sm:flex-1 max-sm:px-3 [box-shadow:inset_0_0_0_1.5px_currentColor]"
          >
            {tr("See the screens", "স্ক্রিন দেখুন")}
          </Link>
        </div>
      </div>
    </div>
  );
}

export function StreetBar({ at: t, jump }) {
  let { tr, l: r } = useApp(),
    i = useRef(null),
    o = useRef(null),
    s = t >= 1 && t <= 8;
  return (
    useEffect(() => {
      let a = () => {
        let l = i.current?.children[Math.min(8, Math.max(1, t))];
        l &&
          o.current &&
          gsap.to(o.current, {
            x: l.offsetLeft,
            width: l.offsetWidth,
            duration: 0.55,
            ease: "back.out(1.25)",
            overwrite: true,
          });
      };
      return (a(), window.addEventListener("resize", a), () => window.removeEventListener("resize", a));
    }, [t, r]),
    (
      <nav
        aria-label={tr("Shops on the street", "রাস্তার দোকান")}
        aria-hidden={!s}
        className={`fixed inset-x-0 bottom-[calc(12px+env(safe-area-inset-bottom))] z-40 flex justify-center px-2 transition duration-500 ${s ? "" : "pointer-events-none invisible translate-y-24 opacity-0"}`}
      >
        <Glass className="glass-clear p-1.5" radius={28} rim={15} push={44}>
          <div ref={i} className="relative flex items-center">
            <span
              ref={o}
              aria-hidden={true}
              className="absolute left-0 top-0 h-full w-11 rounded-[22px] bg-gold [box-shadow:inset_0_1px_0_rgba(255,255,255,.8),0_8px_18px_-8px_rgba(150,100,0,.7)]"
            />
            {SHOPS.map((a, l) => (
              <button
                key={a.slug}
                type="button"
                tabIndex={s ? 0 : -1}
                onClick={() => jump(l + 1)}
                aria-current={t === l + 1 ? "step" : undefined}
                aria-label={r(a.short)}
                className={`relative flex h-[46px] items-center justify-center gap-2 rounded-[22px] px-[10px] font-semibold transition-colors duration-300 lg:px-3.5 ${t === l + 1 ? "text-black" : ""}`}
              >
                <Icon name={a.slug} size={21} />
                <span className="hidden text-[.95rem] lg:inline">{r(a.short)}</span>
              </button>
            ))}
          </div>
        </Glass>
      </nav>
    )
  );
}

export function Ride() {
  let { tr } = useApp(),
    e = useRef(null),
    n = useRef(null),
    r = useRef(null),
    i = useRef(null),
    o = useRef(0),
    [s, setS] = useState(0),
    [l, setL] = useState(false),
    c = useCallback(() => {
      let d = e.current;
      if (!d) return 0;
      let v = -d.getBoundingClientRect().top,
        m = window.innerHeight,
        N = Array.from(d.querySelectorAll("[data-stop]")),
        g = 0,
        f = 0;
      for (let [y, _] of N.entries()) {
        let S = _.offsetTop,
          b = _.offsetHeight - (n.current?.offsetHeight ?? m);
        if (v < S) return f + Math.max(0, (v - g) / (S - g));
        if (((f = y + 1), (g = S + b), v <= g)) return f;
      }
      return 8;
    }, []);
  (useEffect(() => {
    let d = false,
      v = () => {},
      m = async () => {
        if (!r.current || !n.current) return;
        let g = matchMedia("(prefers-reduced-motion: reduce)").matches,
          f = innerWidth < 820 || (navigator.hardwareConcurrency ?? 8) <= 4,
          y;
        try {
          y = await (
            await import("./rideEngine")
          ).createRide(r.current, {
            low: f,
            still: g,
            snow: SNOW,
            ready: () => {
              d || setL(true);
            },
          });
        } catch {
          return;
        }
        if (d || !n.current) {
          y.dispose();
          return;
        }
        ((i.current = y), y.go(g ? Math.round(o.current) : o.current, true));
        let _ = new IntersectionObserver(([x]) => y.run(x.isIntersecting), {
          rootMargin: "60px",
        });
        _.observe(n.current);
        let S = new ResizeObserver(() => y.size());
        S.observe(n.current);
        let b = (x) => {
          x.pointerType === "mouse" && y.lean((x.clientX / innerWidth - 0.5) * 2, (0.5 - x.clientY / innerHeight) * 2);
        };
        (g ||
          window.addEventListener("pointermove", b, {
            passive: true,
          }),
          (v = () => {
            (_.disconnect(), S.disconnect(), window.removeEventListener("pointermove", b));
          }));
      },
      N = window.setTimeout(m, 60);
    return () => {
      ((d = true), clearTimeout(N), v(), i.current?.dispose(), (i.current = null));
    };
  }, []),
    useEffect(() => {
      gsap.registerPlugin(ScrollTrigger);
      let d = matchMedia("(prefers-reduced-motion: reduce)").matches,
        v = gsap.context(() => {
          let m = () => {
            let N = c();
            ((o.current = N), i.current?.go(d ? Math.round(N) : N, d));
            let g = e.current && e.current.getBoundingClientRect().bottom < innerHeight * 0.72 ? 9 : Math.round(N);
            setS((f) => (f === g ? f : g));
          };
          (ScrollTrigger.create({
            trigger: e.current,
            start: "top bottom",
            end: "bottom top",
            onUpdate: m,
            onRefresh: m,
            onLeave: () => setS(9),
            onEnterBack: m,
          }),
            ScrollTrigger.create({
              trigger: e.current,
              start: "bottom 72%",
              onEnter: () => setS(9),
              onLeaveBack: m,
            }),
            !d &&
              (gsap.to("[data-hero]", {
                yPercent: -26,
                opacity: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: e.current,
                  start: "top top",
                  end: "+=62%",
                  scrub: true,
                },
              }),
              gsap.utils.toArray("[data-stop]").forEach((N) => {
                let g = N.querySelector("[data-panel]"),
                  f = N.querySelector("[data-phone]");
                (gsap.fromTo(
                  g,
                  {
                    y: 90,
                    scale: 0.93,
                    autoAlpha: 0,
                    transformOrigin: "50% 100%",
                  },
                  {
                    y: 0,
                    scale: 1,
                    autoAlpha: 1,
                    ease: "power2.out",
                    scrollTrigger: {
                      trigger: N,
                      start: "top 62%",
                      end: "top 6%",
                      scrub: 0.5,
                    },
                  },
                ),
                  gsap.fromTo(
                    g,
                    {
                      y: 0,
                      scale: 1,
                      autoAlpha: 1,
                    },
                    {
                      y: -70,
                      scale: 0.95,
                      autoAlpha: 0,
                      ease: "power1.in",
                      immediateRender: false,
                      scrollTrigger: {
                        trigger: N,
                        start: "bottom 96%",
                        end: "bottom 52%",
                        scrub: 0.4,
                      },
                    },
                  ),
                  f &&
                    gsap.fromTo(
                      f,
                      {
                        y: 120,
                        rotate: -5,
                      },
                      {
                        y: 0,
                        rotate: 0,
                        ease: "power2.out",
                        scrollTrigger: {
                          trigger: N,
                          start: "top 45%",
                          end: "top -12%",
                          scrub: 0.8,
                        },
                      },
                    ));
              })));
        }, e);
      return () => v.revert();
    }, [c]),
    useEffect(
      () => (
        document.documentElement.classList.toggle("night", NIGHT_STOPS.includes(s)),
        () => document.documentElement.classList.remove("night")
      ),
      [s],
    ));
  let p = (d) => {
      let v = e.current?.querySelectorAll("[data-stop]")[d - 1];
      v &&
        window.scrollTo({
          top: window.scrollY + v.getBoundingClientRect().top + 8,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
    },
    h = Math.min(8, s);
  return (
    <div ref={e} className="relative bg-[#a9c4e0]">
      <div ref={n} className="sticky top-0 h-[100svh] overflow-hidden" aria-hidden={true}>
        <picture key={l ? "first" : h}>
          <source media="(max-aspect-ratio: 19/20)" srcSet={`/ride/t/${l ? 0 : h}-00.webp`} />
          <img
            src={`/ride/w/${l ? 0 : h}-00.webp`}
            alt=""
            width={1440}
            height={900}
            fetchPriority="high"
            className={`absolute inset-0 h-full w-full object-cover object-[50%_14%] [@media(min-aspect-ratio:19/20)]:object-[30%_58%] ${!l && h ? "a-fade" : ""}`}
          />
        </picture>
        <canvas
          ref={r}
          className={`absolute inset-0 block h-full w-full transition-opacity duration-500 ${l ? "opacity-100" : "opacity-0"}`}
        />
      </div>
      <div className="-mt-[100svh]">
        <section className="flex h-[100svh] flex-col justify-start px-5 pt-[96px] text-black sm:px-8 md:pt-[max(100px,13svh)]">
          <div data-hero={true} className="mx-auto w-full max-w-page md:pl-[46%]">
            <h1 className="t-hero max-w-[12ch] md:max-w-[13ch] md:text-[clamp(3rem,5.1vw,5.2rem)]">
              {tr("Software for every business on your street", "পাড়ার প্রতিটা ব্যবসার জন্য সফটওয়্যার")}
            </h1>
            <p className="t-lead mt-4 max-w-[34ch] text-black/80">
              {tr(
                "Billing, stock, school, hospital. Made in West Bengal, in Bengali and English.",
                "বিলিং, স্টক, স্কুল, হাসপাতাল। পশ্চিমবঙ্গে বানানো, বাংলা আর ইংরেজিতে।",
              )}
            </p>
            <div className="day mt-6 flex flex-wrap gap-2.5">
              <Link href="/contact" className="btn btn-gold">
                {tr("Book a free demo", "ফ্রি ডেমো নিন")}
              </Link>
              <Glass className="glass-clear" rim={14} push={34}>
                <button type="button" onClick={() => p(1)} className="min-h-[48px] rounded-full px-6 font-semibold">
                  {tr("Ride down the street", "টোটোয় চড়ে ঘুরে দেখুন")}
                </button>
              </Glass>
            </div>
          </div>
        </section>
        {SHOPS.map((d, v) => (
          <article key={d.slug} id={d.slug} data-stop={true} className="h-[138svh]">
            <div className="sticky top-0 flex h-[100svh] items-end justify-center px-3 pb-[calc(78px+env(safe-area-inset-bottom))] md:items-center md:justify-end md:px-8 md:pb-[70px] md:pt-[80px] xl:pr-[max(32px,calc((100vw-1240px)/2))]">
              <StopPanel s={d} first={v === 0} />
            </div>
          </article>
        ))}
      </div>
      <StreetBar at={s} jump={p} />
    </div>
  );
}
