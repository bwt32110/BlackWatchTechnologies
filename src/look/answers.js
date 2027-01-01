// What the server answers, in Bengali. The server itself answers in English.
const BN = [
  [/^Log in first/, "আগে লগইন করুন।"],
  [/^Pick a course/, "একটা কোর্স বাছো।"],
  [/already have a course/, "তোমার একটা কোর্স চলছে। আগে সেটা শেষ করো।"],
  [/too big/, "CV ৪ MB-র কম রাখো।"],
  [/scripts or other files/, "এই PDF-এর ভেতরে অন্য ফাইল বা স্ক্রিপ্ট আছে। সাধারণ PDF করে আবার দাও।"],
  [/as a PDF/, "CV-টা PDF ফাইলে দাও।"],
  [/CV did not upload/, "CV জমা হয়নি। আবার চেষ্টা করো।"],
  [/starts with https/, "লিংক https:// দিয়ে শুরু হয়।"],
  [/Finish all three/, "আগে তিনটেই শেষ করো।"],
  [/Only an admin/, "এটা শুধু অ্যাডমিন করতে পারেন।"],
  [/brief of a few lines/, "প্রজেক্টের নাম আর কয়েক লাইনের ব্রিফ লিখুন।"],
  [/cannot be changed now/, "এটা এখন আর বদলানো যাবে না।"],
  [/Write the reason/, "কারণটা লিখুন। ছাত্র এটা দেখবে।"],
  [/Write what to change/, "কী বদলাতে হবে লিখুন। ছাত্র এটা দেখবে।"],
  [/not been sent for review/, "এটা এখনও দেখার জন্য পাঠানো হয়নি।"],
];

export const explain = (error, lang) =>
  lang === "bn" ? (BN.find(([en]) => en.test(error ?? ""))?.[1] ?? "জমা হয়নি। আবার চেষ্টা করুন।") : error || "That did not save. Try again.";
