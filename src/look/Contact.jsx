"use client";
import { useApp } from "./Providers";
import { Shell } from "./Shell";
import { DemoForm } from "./DemoForm";
import { CONTACT, waLink } from "./site";
import { Icon, WhatsAppIcon } from "./icons";

export function Contact({ need }) {
  let { tr } = useApp();
  return (
    <Shell>
      <section className="wrap grid gap-10 pb-24 pt-14 md:pt-20 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-[auto_1fr] lg:gap-x-20">
        <div>
          <h1 className="t-hero max-w-[9ch]">{tr("Book a free demo", "ফ্রি ডেমো নিন")}</h1>
          <p className="t-lead mt-5 max-w-[36ch] text-soft">
            {tr(
              "Tell us what you run. We call within 12 hours to fix a time.",
              "আপনি কী চালান বলুন। ১২ ঘণ্টার মধ্যে ফোন করে সময় ঠিক করব।",
            )}
          </p>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <DemoForm need={need} />
        </div>
        <div>
          <h2 className="t-3 font-semibold">{tr("Or talk to us now", "বা এখনই কথা বলুন")}</h2>
          <ul className="mt-3 [border-bottom:1px_solid_var(--line)]">
            {[
              {
                href: waLink(
                  tr("Hello BlackWatch, I would like to know about your software.", "নমস্কার BlackWatch, আপনাদের সফটওয়্যার নিয়ে জানতে চাই।"),
                ),
                icon: <WhatsAppIcon size={22} />,
                name: tr("WhatsApp", "WhatsApp"),
                value: CONTACT.phone,
              },
              {
                href: CONTACT.phoneHref,
                icon: <Icon name="phone" />,
                name: tr("Phone", "ফোন"),
                value: CONTACT.phone,
              },
              {
                href: CONTACT.altHref,
                icon: <Icon name="phone" />,
                name: tr("Second phone", "দ্বিতীয় ফোন"),
                value: CONTACT.alt,
              },
              {
                href: `mailto:${CONTACT.email}`,
                icon: <Icon name="mail" />,
                name: tr("Email", "ইমেল"),
                value: CONTACT.email,
              },
            ].map((n) => (
              <li key={n.href} className="rule">
                <a
                  href={n.href}
                  target={n.href.startsWith("https") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex min-h-[62px] items-center gap-4 py-3"
                >
                  {n.icon}
                  <span className="min-w-0 flex-1 sm:flex sm:items-baseline">
                    <span className="block w-[124px] shrink-0 text-soft">{n.name}</span>
                    <span className="block min-w-0 break-words font-semibold group-hover:underline group-hover:underline-offset-4">
                      {n.value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Shell>
  );
}
