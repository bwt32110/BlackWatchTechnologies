"use client";
import { useMemo } from "react";
import qrcode from "qrcode-generator";
import { CONTACT } from "./site";
import { Logo } from "./icons";
import { COURSES } from "./courses";

export const longDate = (t) =>
  new Date(t).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

export const verifyUrl = (t) => `https://${CONTACT.site}/verify/${t}`;

export function QrCode({ code }) {
  let e = useMemo(() => {
    let n = qrcode(0, "M");
    (n.addData(verifyUrl(code)), n.make());
    let r = n.getModuleCount(),
      i = "";
    for (let o = 0; o < r; o++) for (let s = 0; s < r; s++) n.isDark(o, s) && (i += `M${s} ${o}h1v1h-1z`);
    return {
      d: i,
      n: r,
    };
  }, [code]);
  return (
    <svg
      viewBox={`-2 -2 ${e.n + 4} ${e.n + 4}`}
      className="h-full w-full bg-white"
      role="img"
      aria-label={`QR code to check ${code}`}
      shapeRendering="crispEdges"
    >
      <path d={e.d} fill="#000" />
    </svg>
  );
}

export function CertificateSheet({ f }) {
  return (
    <div
      className="paper paper-wide relative w-full overflow-hidden bg-white text-black [aspect-ratio:297/210] [container-type:inline-size]"
      lang="en"
    >
      <div className="absolute inset-y-0 left-0 w-[3.2cqw] bg-[#ffcd00]" />
      <div className="flex h-full flex-col justify-between py-[5.4cqw] pl-[9cqw] pr-[6.4cqw]">
        <div className="flex items-center gap-[1.4cqw] text-[2.3cqw] font-semibold">
          <span className={"w-[4.4cqw] [&>svg]:h-auto [&>svg]:w-full"}>
            <Logo />
          </span>
          BlackWatch Technologies
        </div>
        <div>
          <p className="text-[2.1cqw]">This certificate is given to</p>
          <p className="mt-[.6cqw] text-[6.6cqw] font-[660] leading-[1.05] tracking-[-.02em]">{f.name}</p>
          <p className="mt-[1.6cqw] max-w-[66cqw] text-[2.1cqw] leading-[1.5]">
            {"for completing the "}
            {f.weeks}
            {"-week internship in "}
            <b className="font-semibold">{f.track}</b>, with a finished project that we have reviewed.
          </p>
        </div>
        <div className="flex items-end justify-between">
          <div className="grid grid-cols-2 gap-x-[6cqw] text-[1.55cqw] leading-[1.5]">
            <p className="w-[22cqw] border-t border-black pt-[.8cqw]">
              <b className="font-semibold">{CONTACT.owner.en}</b>
              <br />
              Owner, BlackWatch Technologies
              <br />
              {"Udyam (MSME) "}
              {CONTACT.udyam}
            </p>
            <p className="pt-[.8cqw]">
              {"Issued on "}
              {longDate(f.issued)}
              <br />
              {"Certificate "}
              {f.certificate}
              <br />
              {"Check it at "}
              {CONTACT.site}/verify
            </p>
          </div>
          <div className="h-[12cqw] w-[12cqw]">
            <QrCode code={f.certificate} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function LetterSheet({ f }) {
  let e = COURSES.find((n) => n.title.en === f.track);
  return (
    <div className="paper w-full bg-white text-black [aspect-ratio:210/297] [container-type:inline-size]" lang="en">
      <div className="flex h-full flex-col p-[9cqw] text-[2.15cqw] leading-[1.62]">
        <div className="flex items-start justify-between border-b border-black pb-[3cqw]">
          <div className="flex items-center gap-[1.8cqw] text-[3cqw] font-semibold">
            <span className={"w-[5.6cqw] [&>svg]:h-auto [&>svg]:w-full"}>
              <Logo />
            </span>
            BlackWatch Technologies
          </div>
          <p className="text-right text-[1.75cqw] leading-[1.5]">
            {CONTACT.phone}
            <br />
            {CONTACT.email}
            <br />
            {"Udyam (MSME) "}
            {CONTACT.udyam}
          </p>
        </div>
        <p className="mt-[5cqw]">{longDate(f.issued)}</p>
        <h3 className="mt-[4cqw] text-[3.6cqw]">
          {"Letter about "}
          {f.name}
        </h3>
        <p className="mt-[3cqw]">
          {f.name}
          {" completed our "}
          {f.weeks}
          {"-week internship in "}
          {f.track}
          {f.from ? `, starting on ${longDate(f.from)}` : ""}.
        </p>
        {e && (
          <>
            <p className="mt-[2.4cqw]">The work was:</p>
            <ul className="mt-[1cqw] list-disc pl-[4cqw]">
              {e.deliverables.map((n) => (
                <li key={n.en}>{n.en}</li>
              ))}
            </ul>
          </>
        )}
        <p className="mt-[2.4cqw]">
          {"We read the project and watched the demonstration video before giving this letter. The tools used in the course are "}
          {e ? e.techStack.join(", ") : f.track}.
        </p>
        <p className="mt-[2.4cqw]">
          {"Anyone may call us on "}
          {CONTACT.phone}
          {" to ask about this internship."}
        </p>
        <div className="mt-auto flex items-end justify-between">
          <p className="w-[36cqw] border-t border-black pt-[1.2cqw] leading-[1.5]">
            <b className="font-semibold">{CONTACT.owner.en}</b>
            <br />
            Owner, BlackWatch Technologies
          </p>
          <div className="text-right text-[1.6cqw]">
            <div className="mb-[1cqw] ml-auto h-[15cqw] w-[15cqw]">
              <QrCode code={f.letter} />
            </div>
            {f.letter}
          </div>
        </div>
      </div>
    </div>
  );
}
