"use client";
import { useEffect, useRef, useState } from "react";
import { useApp } from "./Providers";
import { Icon } from "./icons";

export function Gallery({ shots, name }) {
  let { tr, l: r } = useApp(),
    t = shots,
    i = useRef(null),
    o = useRef(null),
    [s, setS] = useState(null);
  (useEffect(() => {
    let c = o.current;
    c && (s !== null && !c.open && c.showModal(), s === null && c.open && c.close());
  }, [s]),
    useEffect(() => {
      if (s === null) return;
      let c = (p) => {
        (p.key === "ArrowRight" && setS((h) => ((h ?? 0) + 1) % t.length),
          p.key === "ArrowLeft" && setS((h) => ((h ?? 0) + t.length - 1) % t.length));
      };
      return (document.addEventListener("keydown", c), () => document.removeEventListener("keydown", c));
    }, [s, t.length]));
  let l = (c) =>
      i.current?.scrollBy({
        left: c * i.current.clientWidth * 0.8,
        behavior: "smooth",
      }),
    u = s === null ? null : t[s];
  return (
    <div className="relative">
      <ul
        ref={i}
        className="flex snap-x snap-mandatory items-start gap-5 sm:items-end overflow-x-auto overscroll-x-contain px-5 pb-10 pt-3 [scrollbar-width:none] sm:gap-8 sm:px-[max(32px,calc((100vw-1240px)/2+32px))]"
      >
        {t.map((c, p) => (
          <li key={c.src} className={`shrink-0 snap-center ${c.tall ? "w-[228px] max-sm:-order-1 sm:w-[252px]" : "w-[86vw] sm:w-[720px]"}`}>
            <button type="button" onClick={() => setS(p)} className="block w-full cursor-zoom-in rounded-[18px] text-left">
              {c.tall ? (
                <span className="phone">
                  <img src={c.src} alt={r(c.alt)} width={640} height={1385} loading="lazy" />
                </span>
              ) : (
                <img src={c.src} alt={r(c.alt)} width={1440} height={900} loading={p ? "lazy" : "eager"} className="screen" />
              )}
              <span className="mt-4 block text-[1.05rem] font-semibold">{r(c.alt)}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="wrap hidden justify-end gap-2 sm:flex">
        <button
          type="button"
          onClick={() => l(-1)}
          aria-label={tr("Previous screens", "আগের স্ক্রিন")}
          className="grid h-12 w-12 place-items-center rounded-full bg-mist hover:bg-line"
        >
          <Icon name="left" />
        </button>
        <button
          type="button"
          onClick={() => l(1)}
          aria-label={tr("More screens", "পরের স্ক্রিন")}
          className="grid h-12 w-12 place-items-center rounded-full bg-mist hover:bg-line"
        >
          <Icon name="right" />
        </button>
      </div>
      <dialog
        ref={o}
        onClose={() => setS(null)}
        onClick={(c) => {
          c.target === o.current && setS(null);
        }}
        aria-label={`${name}: ${u ? r(u.alt) : ""}`}
        className="m-auto h-[100svh] max-h-none w-screen max-w-none bg-transparent p-3 text-white backdrop:bg-[#060a24]/90 sm:p-8"
      >
        {u && s !== null && (
          <div className={"pointer-events-none flex h-full flex-col items-center justify-center gap-4 [&>*]:pointer-events-auto"}>
            {u.tall ? (
              <img src={u.src} alt={r(u.alt)} className="min-h-0 max-w-full rounded-2xl object-contain" />
            ) : (
              <div key={u.src} className="min-h-0 max-w-full overflow-x-auto overscroll-contain rounded-2xl max-sm:w-full sm:contents">
                <img
                  src={u.src}
                  alt={r(u.alt)}
                  className="min-h-0 rounded-2xl object-contain max-sm:h-[min(66svh,560px)] max-sm:w-auto max-sm:max-w-none sm:max-w-full"
                />
              </div>
            )}
            {!u.tall && (
              <p className="-mt-1 text-white/80 sm:hidden">{tr("Slide it sideways to see the rest", "বাকিটা দেখতে পাশে সরান")}</p>
            )}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setS((s + t.length - 1) % t.length)}
                aria-label={tr("Previous", "আগে")}
                className="grid h-12 w-12 place-items-center rounded-full bg-white/15 hover:bg-white/25"
              >
                <Icon name="left" />
              </button>
              <p className="min-w-[130px] flex-1 text-center font-semibold sm:min-w-[300px]">{r(u.alt)}</p>
              <button
                type="button"
                onClick={() => setS((s + 1) % t.length)}
                aria-label={tr("Next", "পরে")}
                className="grid h-12 w-12 place-items-center rounded-full bg-white/15 hover:bg-white/25"
              >
                <Icon name="right" />
              </button>
              <button
                type="button"
                autoFocus={true}
                onClick={() => setS(null)}
                aria-label={tr("Close", "বন্ধ করুন")}
                className="grid h-12 w-12 place-items-center rounded-full bg-white text-black"
              >
                <Icon name="close" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
