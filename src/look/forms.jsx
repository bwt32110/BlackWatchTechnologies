"use client";
import { useEffect, useId, useRef } from "react";
import { useApp } from "./Providers";
import { Icon } from "./icons";

export function Field({ label, hint, error, children }) {
  let i = useId(),
    o = error || hint;
  return (
    <div>
      <label htmlFor={i} className="mb-1.5 block font-semibold">
        {label}
      </label>
      {children({
        id: i,
        ...(error
          ? {
              "aria-invalid": true,
            }
          : {}),
        ...(o
          ? {
              "aria-describedby": `${i}n`,
            }
          : {}),
      })}
      {o && (
        <p id={`${i}n`} className={`t-small mt-1.5 ${error ? "font-semibold text-bad" : "text-faint"}`}>
          {o}
        </p>
      )}
    </div>
  );
}

export function Sheet({ title, onClose, children, wide }) {
  let i = useRef(null),
    { tr } = useApp(),
    s = useRef(onClose);
  return (
    (s.current = onClose),
    useEffect(() => {
      let a = document.activeElement;
      (i.current?.focus(), (document.body.style.overflow = "hidden"));
      let l = (u) => {
        if ((u.key === "Escape" && s.current(), u.key !== "Tab" || !i.current)) return;
        let c = Array.from(i.current.querySelectorAll("a[href],button:not([disabled]),input,select,textarea")).filter(
          (d) => d.offsetParent,
        );
        if (!c.length) return;
        let p = c[0],
          h = c[c.length - 1];
        u.shiftKey && (document.activeElement === p || document.activeElement === i.current)
          ? (u.preventDefault(), h.focus())
          : !u.shiftKey && document.activeElement === h && (u.preventDefault(), p.focus());
      };
      return (
        document.addEventListener("keydown", l),
        () => {
          (document.removeEventListener("keydown", l), (document.body.style.overflow = ""), a?.focus?.());
        }
      );
    }, []),
    (
      <div className="no-print fixed inset-0 z-[70]">
        <button type="button" tabIndex={-1} aria-hidden={true} className="a-fade absolute inset-0 bg-black/40" onClick={onClose} />
        <div
          ref={i}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          tabIndex={-1}
          className={`a-sheet absolute bottom-0 right-0 flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-sheet bg-paper outline-none md:inset-y-3 md:right-3 md:max-h-none md:rounded-sheet ${wide ? "md:w-[620px]" : "md:w-[520px]"}`}
        >
          <div className="flex items-center justify-between gap-4 py-3 pl-6 pr-3">
            <h2 className="t-3 font-semibold">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={tr("Close", "বন্ধ করুন")}
              className="grid h-11 w-11 place-items-center rounded-full hover:bg-mist"
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-6 pb-8">{children}</div>
        </div>
      </div>
    )
  );
}

export function Empty({ title, text, children }) {
  return (
    <div className="rounded-sheet bg-mist px-6 py-12 text-center sm:py-16">
      <h2 className="t-2">{title}</h2>
      <p className="mx-auto mt-3 max-w-[44ch] text-soft">{text}</p>
      {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}

export const Pills = ({ all, value, onPick, label }) => (
  <div
    role="group"
    aria-label={label}
    className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
  >
    {all.map((i) => (
      <button
        key={i.key}
        type="button"
        aria-pressed={value === i.key}
        onClick={() => onPick(i.key)}
        className={`flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 font-semibold ${value === i.key ? "bg-ink text-paper" : "[box-shadow:inset_0_0_0_1.5px_var(--line)] hover:[box-shadow:inset_0_0_0_1.5px_currentColor]"}`}
      >
        {i.name}
        {i.count !== undefined && <span className={value === i.key ? "opacity-75" : "text-faint"}>{i.count}</span>}
      </button>
    ))}
  </div>
);

export const shortDate = (t, e) =>
  new Date(t).toLocaleDateString(e === "bn" ? "bn-IN" : "en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

export const rupees = (t) =>
  `₹${t.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
    minimumFractionDigits: Number.isInteger(t) ? 0 : 2,
  })}`;
