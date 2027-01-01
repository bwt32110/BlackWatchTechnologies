"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { SHOPS, streetPhoto } from "./shops";
import { useApp } from "./Providers";
import { clearDraft, readDraft } from "./DemoForm";
import { createProject, submitClientFeedback } from "@/app/actions/projects";
import { Empty, Field, Sheet, shortDate } from "./forms";
import { SERVICES, STEPS, serviceName, stepAt } from "./services";
import { Icon, WhatsAppIcon } from "./icons";
import { PortalHeader, ProgressLine, StatusPill } from "./portal";
import { CONTACT, waLink } from "./site";
import Link from "next/link";

export const photoFor = (t) =>
  streetPhoto(SHOPS.some((e) => e.slug === t) ? t : t === "erp" ? "hardware" : t === "school" ? "school" : "custom");

export function NewRequest({ onClose, onSent }) {
  let { tr, l: r, say } = useApp(),
    [o, setO] = useState({
      service: "",
      title: "",
      description: "",
    }),
    [a, setA] = useState({}),
    [u, c] = useTransition();
  useEffect(() => {
    let d = readDraft();
    d &&
      setO((v) => ({
        ...v,
        service: d.need,
        description: d.note,
      }));
  }, []);
  let p = (d) => (v) => {
      (setO({
        ...o,
        [d]: v.target.value,
      }),
        setA({}));
    },
    h = (d) => {
      d.preventDefault();
      let v = {};
      if (
        (o.service || (v.service = tr("Pick what you need.", "কী দরকার বেছে নিন।")),
        o.title.trim().length < 3 && (v.title = tr("Give it a short name.", "একটা ছোট নাম দিন।")),
        o.description.trim().length < 20 &&
          (v.description = tr("Write a line or two more, so we can prepare.", "আর এক-দু লাইন লিখুন, যাতে আমরা তৈরি হতে পারি।")),
        setA(v),
        Object.keys(v).length)
      )
        return;
      let m = new FormData();
      (Object.entries(o).forEach(([N, g]) => m.set(N, g)),
        c(async () => {
          (
            await createProject(m).catch(() => ({
              ok: false,
            }))
          ).ok
            ? (clearDraft(), say(tr("Request sent. We will call you.", "অনুরোধ পাঠানো হয়েছে। আমরা ফোন করব।")), onSent(), onClose())
            : setA({
                all: tr(
                  "That did not go through. Try again, or write to us on WhatsApp.",
                  "পাঠানো যায়নি। আবার চেষ্টা করুন, বা WhatsApp-এ লিখুন।",
                ),
              });
        }));
    };
  return (
    <Sheet title={tr("New request", "নতুন অনুরোধ")} onClose={onClose}>
      <form noValidate={true} onSubmit={h} className="grid gap-5 pt-1">
        <Field label={tr("What do you need?", "কী দরকার?")} error={a.service}>
          {(d) => (
            <select {...d} className="field" value={o.service} onChange={p("service")}>
              <option value="" disabled={true}>
                {tr("Choose one", "একটা বেছে নিন")}
              </option>
              {SERVICES.map((v) => (
                <option key={v.key} value={v.key}>
                  {r(v.name)}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field label={tr("A name for this work", "কাজটার নাম")} error={a.title}>
          {(d) => (
            <input
              {...d}
              className="field"
              maxLength={120}
              placeholder={tr("Billing for the Memari shop", "মেমারির দোকানের বিলিং")}
              value={o.title}
              onChange={p("title")}
            />
          )}
        </Field>
        <Field label={tr("Tell us about it", "বিস্তারিত বলুন")} error={a.description}>
          {(d) => (
            <textarea
              {...d}
              className="field"
              rows={6}
              maxLength={4e3}
              placeholder={tr(
                "How many shops and people, what you use now, and what goes wrong with it.",
                "কটা দোকান, কজন লোক, এখন কী ব্যবহার করেন, আর তাতে কী অসুবিধা।",
              )}
              value={o.description}
              onChange={p("description")}
            />
          )}
        </Field>
        {a.all && (
          <p role="alert" className="rounded-field bg-badbg px-4 py-3 font-semibold text-bad">
            {a.all}
          </p>
        )}
        <button className="btn btn-gold" disabled={u}>
          {u ? tr("Sending", "পাঠানো হচ্ছে") : tr("Send request", "অনুরোধ পাঠান")}
        </button>
      </form>
    </Sheet>
  );
}

export function Feedback({ p: t }) {
  let { tr, say } = useApp(),
    [r, setR] = useState(t.client_rating ?? 0),
    [o, setO] = useState(t.client_feedback ?? ""),
    [a, l] = useTransition(),
    u = useRouter();
  return t.client_rating ? (
    <div>
      <h3 className="t-3 font-semibold">{tr("Your rating", "আপনার রেটিং")}</h3>
      <p className="mt-2 flex text-[#a87800]" aria-label={tr(`${t.client_rating} of 5`, `৫-এর মধ্যে ${t.client_rating}`)}>
        {[1, 2, 3, 4, 5].map((c) => (
          <Icon key={c} name="star" size={24} fill={c <= (t.client_rating ?? 0)} />
        ))}
      </p>
      {t.client_feedback && <p className="mt-2 text-soft">{t.client_feedback}</p>}
    </div>
  ) : (
    <form
      onSubmit={(c) => {
        if ((c.preventDefault(), !r)) {
          say(tr("Tap a star first.", "আগে একটা তারায় চাপ দিন।"), true);
          return;
        }
        l(async () => {
          let p = await submitClientFeedback({
            projectId: t.id,
            rating: r,
            feedback: o,
          }).catch(() => ({
            ok: false,
          }));
          (say(
            p.ok
              ? tr("Thank you. We read every one.", "ধন্যবাদ। আমরা প্রতিটাই পড়ি।")
              : tr("That did not save. Try again.", "জমা হয়নি। আবার চেষ্টা করুন।"),
            !p.ok,
          ),
            p.ok && u.refresh());
        });
      }}
    >
      <h3 className="t-3 font-semibold">{tr("How did we do?", "কাজ কেমন হল?")}</h3>
      <div role="radiogroup" aria-label={tr("Stars", "তারা")} className="mt-2 flex text-[#a87800]">
        {[1, 2, 3, 4, 5].map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={r === c}
            aria-label={`${c}`}
            onClick={() => setR(c)}
            className="grid h-12 w-11 place-items-center rounded-full"
          >
            <Icon name="star" size={28} fill={c <= r} />
          </button>
        ))}
      </div>
      <Field label={tr("Tell us more (if you like)", "আরও কিছু (ইচ্ছে হলে)")}>
        {(c) => <textarea {...c} className="field" rows={3} maxLength={2e3} value={o} onChange={(p) => setO(p.target.value)} />}
      </Field>
      <button className="btn btn-ink mt-3" disabled={a}>
        {tr("Send rating", "রেটিং পাঠান")}
      </button>
    </form>
  );
}

export function ProjectCard({ p }) {
  let { tr, l, lang } = useApp(),
    i = stepAt(p.status),
    o = p.status === "closed",
    s = tr(`Hello BlackWatch, this is about my work "${p.title}".`, `নমস্কার BlackWatch, আমার "${p.title}" কাজটা নিয়ে কথা ছিল।`);
  return (
    <article className="overflow-hidden rounded-sheet bg-card [box-shadow:0_0_0_1px_var(--line)]">
      <div className="grid md:grid-cols-[260px_1fr]">
        <img src={photoFor(p.service)} alt="" width={844} height={1500} className="h-44 w-full object-cover object-[50%_24%] md:h-full" />
        <div className="p-6 sm:p-9">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="t-2">{p.title}</h2>
              <p className="mt-1.5 text-soft">
                {serviceName(p.service, lang)}
                {", "}
                {shortDate(p.created_at, lang)}
              </p>
            </div>
            <StatusPill status={p.status} />
          </div>
          <div className="mt-6">
            <ProgressLine status={p.status} />
          </div>
        </div>
      </div>
      <div className={"grid gap-px bg-line [border-top:1px_solid_var(--line)] md:grid-cols-2 [&>*]:bg-card [&>*]:p-6 sm:[&>*]:p-9"}>
        <section>
          <h3 className="t-3 font-semibold">{o ? tr("This work is closed", "এই কাজটা বন্ধ") : tr("What happens next", "এর পরে কী")}</h3>
          <p className="mt-2 text-soft">
            {o
              ? tr("Write to us if you want to open it again.", "আবার শুরু করতে চাইলে লিখুন।")
              : p.status === "confirmed"
                ? tr(
                    "You have agreed to the price. We start building and post news here.",
                    "দামে আপনি রাজি হয়েছেন। আমরা কাজ শুরু করছি, খবর এখানেই দেব।",
                  )
                : l(STEPS[i].next)}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {p.status === "quoted" && p.quoted_price && (
              <a
                className="btn btn-gold"
                target="_blank"
                rel="noreferrer"
                href={waLink(
                  tr(
                    `${s}

I agree to the price: ${p.quoted_price}`,
                    `${s}

আমি এই দামে রাজি: ${p.quoted_price}`,
                  ),
                )}
              >
                {tr("I agree to this price", "এই দামে রাজি")}
              </a>
            )}
            <a className="btn btn-line" target="_blank" rel="noreferrer" href={waLink(s)}>
              <WhatsAppIcon /> {tr("Ask on WhatsApp", "WhatsApp-এ জিজ্ঞেস করুন")}
            </a>
          </div>
        </section>
        <section>
          {p.quoted_price && (
            <div className="mb-6">
              <h3 className="text-soft">{tr("Price", "দাম")}</h3>
              <p className="mt-1 text-[2.1rem] font-[660] leading-none tracking-[-.02em]">{p.quoted_price}</p>
            </div>
          )}
          <h3 className="t-3 font-semibold">{tr("Note from us", "আমাদের কথা")}</h3>
          <p className="mt-2 whitespace-pre-line text-soft">{p.admin_notes || tr("Nothing yet.", "এখনও কিছু নেই।")}</p>
        </section>
        <section>
          <h3 className="t-3 font-semibold">{tr("What you asked for", "আপনি যা চেয়েছেন")}</h3>
          <p className="mt-2 whitespace-pre-line text-soft">{p.description}</p>
        </section>
        <section>
          {p.status === "delivered" || p.client_rating ? (
            <Feedback p={p} />
          ) : (
            <>
              <h3 className="t-3 font-semibold">{tr("In a hurry?", "তাড়া আছে?")}</h3>
              <p className="mt-2 text-soft">
                {tr("Call us on ", "ফোন করুন ")}
                <a className="link text-ink" href={CONTACT.phoneHref}>
                  {CONTACT.phone}
                </a>
              </p>
            </>
          )}
        </section>
      </div>
    </article>
  );
}

export function ClientHome({ name, isAdmin, projects, start = false }) {
  let { tr, lang } = useApp(),
    s = useRouter(),
    [a, setA] = useState(start),
    [u, setU] = useState(projects[0]?.id ?? ""),
    p = projects.find((h) => h.id === u) ?? projects[0];
  return (
    <>
      <PortalHeader name={name} admin={isAdmin} />
      <main className="wrap pb-24 pt-10 md:pt-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <h1 className="t-1">{tr(`Hello, ${name.split(" ")[0]}`, `নমস্কার, ${name.split(" ")[0]}`)}</h1>
          <button type="button" className="btn btn-gold" onClick={() => setA(true)}>
            {tr("New request", "নতুন অনুরোধ")}
          </button>
        </div>
        {p ? (
          <>
            {projects.length > 1 && (
              <div
                role="tablist"
                aria-label={tr("Your work", "আপনার কাজ")}
                className="-mx-5 mb-5 flex gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0"
              >
                {projects.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    role="tab"
                    aria-selected={h.id === p.id}
                    onClick={() => setU(h.id)}
                    className={`min-w-[210px] shrink-0 rounded-pic px-5 py-3.5 text-left ${h.id === p.id ? "bg-ink text-paper" : "[box-shadow:inset_0_0_0_1.5px_var(--line)]"}`}
                  >
                    <span className="block max-w-[260px] truncate font-semibold">{h.title}</span>
                    <span className={h.id === p.id ? "opacity-80" : "text-soft"}>{serviceName(h.service, lang)}</span>
                  </button>
                ))}
              </div>
            )}
            <ProjectCard key={p.id} p={p} />
          </>
        ) : (
          <Empty
            title={tr("Nothing here yet", "এখনও কিছু নেই")}
            text={tr(
              "Tell us what you need. You will see every step of the work on this page.",
              "কী দরকার বলুন। কাজের প্রতিটা ধাপ এই পাতায় দেখতে পাবেন।",
            )}
          >
            <button type="button" className="btn btn-gold" onClick={() => setA(true)}>
              {tr("Send your first request", "প্রথম অনুরোধ পাঠান")}
            </button>
          </Empty>
        )}
        <p className="mt-10">
          <Link className="link" href="/reset-password">
            {tr("Change my password", "পাসওয়ার্ড বদলান")}
          </Link>
        </p>
      </main>
      {a && (
        <NewRequest
          onClose={() => setA(false)}
          onSent={() => {
            (setU(""), s.refresh());
          }}
        />
      )}
    </>
  );
}
