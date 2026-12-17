"use client";

import Link from "next/link";

export function CredentialDocument({
  kind,
  studentName,
  trackTitle,
  durationWeeks,
  code,
  issuedAt,
  onClose,
}: {
  kind: "certificate" | "lor";
  studentName: string;
  trackTitle: string;
  durationWeeks: number;
  code: string;
  issuedAt: string;
  onClose: () => void;
}) {
  const dateStr = new Date(issuedAt).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm print:static print:bg-white print:p-0">
      <div className="max-h-[92vh] w-full max-w-[780px] overflow-y-auto rounded-3xl border border-line bg-white p-6 text-[#1a1726] shadow-2xl print:max-h-none print:border-0 print:shadow-none sm:p-10">
        <div className="mb-4 flex items-center justify-between print:hidden">
          <span className="rounded-full bg-[#ede8fe] px-3 py-1 text-xs font-bold text-[#6d4aec]">
            {kind === "certificate" ? "MSME Internship Certificate" : "Letter of Recommendation (LOR)"}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-full bg-[#6d4aec] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#5b39d8]"
            >
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-gray-300 px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-100"
            >
              Close
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="rounded-2xl border-4 border-[#6d4aec]/30 bg-[#faf8ff] p-6 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-200 pb-5">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-widest text-[#6d4aec]">
                BlackWatch Technologies
              </div>
              <div className="mt-1 text-xs text-gray-600">
                MSME Registered · Udyam Reg: <b>UDYAM-WB-02-0058922</b> · West Bengal, India
              </div>
            </div>
            <div className="text-right text-xs text-gray-600">
              <div>Credential ID: <b className="text-[#1a1726]">{code}</b></div>
              <div>Issued: {dateStr}</div>
            </div>
          </div>

          {kind === "certificate" ? (
            <div className="py-8 text-center">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#6d4aec]">
                Certificate of Internship Completion
              </div>
              <p className="mt-4 text-sm text-gray-600">This is to proudly certify that</p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#241e5b]">{studentName}</h2>
              <p className="mx-auto mt-4 max-w-[54ch] text-sm leading-relaxed text-gray-700">
                has successfully completed the <b>{durationWeeks}-week</b> project-based internship in{" "}
                <b className="text-[#6d4aec]">{trackTitle}</b> at <b>BlackWatch Technologies</b>,
                demonstrating practical software engineering skills and completing a verified public
                product demonstration.
              </p>
            </div>
          ) : (
            <div className="space-y-4 py-6 text-sm leading-relaxed text-gray-700">
              <div className="text-center text-xs font-bold uppercase tracking-[0.2em] text-[#6d4aec]">
                Letter of Recommendation
              </div>
              <p>Date: {dateStr}</p>
              <p>To Whom It May Concern,</p>
              <p>
                I am pleased to recommend <b>{studentName}</b>, who completed a{" "}
                <b>{durationWeeks}-week</b> project-based internship in{" "}
                <b>{trackTitle}</b> with <b>BlackWatch Technologies</b> (MSME Udyam:{" "}
                UDYAM-WB-02-0058922).
              </p>
              <p>
                During this tenure, {studentName} consistently delivered production-grade work,
                followed clean engineering practices, and publicly demonstrated their completed
                project. They showed strong ownership, fast learning ability, and clear technical
                communication.
              </p>
              <p>
                We strongly recommend {studentName} for software engineering and technology roles
                and wish them every success ahead.
              </p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-gray-200 pt-5 text-xs">
            <div>
              <div className="font-bold text-[#241e5b]">Debjit Sarkar</div>
              <div className="text-gray-600">Founder & Proprietor, BlackWatch Technologies</div>
            </div>
            <Link
              href={`/verify/${code}`}
              target="_blank"
              className="font-semibold text-[#6d4aec] underline print:text-gray-700"
            >
              Verify: /verify/{code}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
