import type { Loc } from "./data";
import type { InternshipEnrollment } from "./types";

/** The six steps of an internship, in order. */
export const STEPS: { key: string; name: Loc; now: Loc }[] = [
  { key: "applied", name: { en: "Applied", bn: "আবেদন" }, now: { en: "We are checking your details. You will see your project here after that.", bn: "তোমার তথ্য দেখছি। হয়ে গেলে এখানেই প্রজেক্ট দেখতে পাবে।" } },
  { key: "verified", name: { en: "Verified", bn: "যাচাই" }, now: { en: "You are in. We are writing your project brief.", bn: "তুমি নির্বাচিত। তোমার প্রজেক্টের ব্রিফ লিখছি।" } },
  { key: "project", name: { en: "Project given", bn: "প্রজেক্ট" }, now: { en: "Read your brief below and start.", bn: "নিচে ব্রিফ পড়ে কাজ শুরু করো।" } },
  { key: "building", name: { en: "Building", bn: "বানাচ্ছ" }, now: { en: "Keep building. Send it when all three things below are done.", bn: "কাজ চালিয়ে যাও। নিচের তিনটে হলে পাঠাও।" } },
  { key: "review", name: { en: "With us", bn: "আমাদের কাছে" }, now: { en: "We are looking at your work. The answer comes here.", bn: "তোমার কাজ দেখছি। উত্তর এখানেই আসবে।" } },
  { key: "done", name: { en: "Certificate", bn: "সার্টিফিকেট" }, now: { en: "Finished. Your certificate and letter are ready.", bn: "শেষ। সার্টিফিকেট আর চিঠি তৈরি।" } },
];

/** Where this student is now: 0 (applied) to 5 (certificate). */
export function stepOf(e: InternshipEnrollment): number {
  if (e.status === "completed" || e.status === "approved") return 5;
  if (e.status === "submitted") return 4;
  if (!e.verified_at) return 0;
  if (!e.project_brief) return 1;
  return e.linkedin_experience_added || e.selection_post_url || e.demo_video_post_url || e.project_repo_url ? 3 : 2;
}

/** A first draft of the brief from the course, for the admin to change before it is sent. */
type Course = { title: Loc; deliverables: Loc[]; techStack: string[]; syllabus: string[] };
export function draftBrief(t: Course): { title: string; brief: string } {
  return {
    title: t.deliverables[0]?.en ?? t.title.en,
    brief: [
      "What you build", t.deliverables[0]?.en ?? t.title.en, "",
      "Use", t.techStack.join(", "), "",
      "Week by week", ...t.syllabus.map((s) => `- ${s}`), "",
      "What you hand in",
      "- The working project: a live link or the files on GitHub",
      "- A short README: what it does and how to run it",
      "- A 2-minute video that shows it working", "",
      "Rules",
      "- Your own work. Say where you used someone else's code.",
      "- No real person's private data. Use made-up names and numbers.",
      "- Never put passwords or keys in the files.",
    ].join("\n"),
  };
}
