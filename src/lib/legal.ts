import type { Loc } from "./data";

/** Change this date whenever the meaning of the texts below changes. Everyone is then asked to agree again. */
export const LEGAL_VERSION = "2027-01-01";

const x = (en: string, bn: string): Loc => ({ en, bn });
export type LegalDoc = { title: Loc; intro: Loc; parts: { h: Loc; p: Loc[] }[] };

const MAIL = "technologiesblackwatch@gmail.com";
const TEL = "+91 89183 68960";

export const PRIVACY: LegalDoc = {
  title: x("Privacy policy", "প্রাইভেসি পলিসি"),
  intro: x(
    "BlackWatch Technologies (sole proprietorship, Udyam UDYAM-WB-02-0058922, West Bengal, India) runs this website and its client and student pages. This page says what we keep about you, why, and what you can ask us to do.",
    "BlackWatch Technologies (একক মালিকানার ব্যবসা, Udyam UDYAM-WB-02-0058922, পশ্চিমবঙ্গ, ভারত) এই ওয়েবসাইট আর ক্লায়েন্ট ও ছাত্রদের পাতা চালায়। আপনার কী তথ্য রাখি, কেন রাখি, আর আপনি আমাদের কী করতে বলতে পারেন, সব এখানে লেখা।"),
  parts: [
    { h: x("What we keep", "কী কী রাখি"), p: [
      x("From everyone with an account: name, email and phone number, and the date you agreed to this policy. Your password is stored scrambled. We cannot read it.", "যাঁদের অ্যাকাউন্ট আছে: নাম, ইমেল, ফোন নম্বর, আর কবে এই পলিসিতে রাজি হয়েছেন। পাসওয়ার্ড সাংকেতিক করে রাখা থাকে, আমরা পড়তে পারি না।"),
      x("From clients: the business name, what you ask for, the price, our notes and your rating.", "ক্লায়েন্টদের: ব্যবসার নাম, কী চেয়েছেন, দাম, আমাদের নোট আর আপনার রেটিং।"),
      x("From students: college, degree, year, the CV you upload, the links you send, your project, our feedback and your certificate.", "ছাত্রছাত্রীদের: কলেজ, ডিগ্রি, বছর, আপলোড করা CV, পাঠানো লিংক, প্রজেক্ট, আমাদের মতামত আর সার্টিফিকেট।"),
      x("If you use Google to log in, Google gives us your name and email. It does not give us your Google password.", "Google দিয়ে লগইন করলে Google আমাদের আপনার নাম আর ইমেল দেয়। Google-এর পাসওয়ার্ড দেয় না।"),
    ] },
    { h: x("Why we use it", "কেন লাগে"), p: [
      x("To log you in, call you about a demo, do the work you asked for, run your internship, and issue and check certificates. We do not sell your data and we do not use it for other companies' advertising.", "আপনাকে লগইন করাতে, ডেমোর জন্য ফোন করতে, আপনার কাজ করতে, ইন্টার্নশিপ চালাতে, আর সার্টিফিকেট দিতে ও যাচাই করতে। আপনার তথ্য আমরা বেচি না, অন্য কোম্পানির বিজ্ঞাপনেও দিই না।"),
    ] },
    { h: x("Who else can see it", "আর কে দেখতে পায়"), p: [
      x("Only the people at BlackWatch who need it. Our database and file storage are run by Supabase, the website runs on a hosting company's servers, and Google handles Google log-in. They work for us under their own security terms, and their computers may be outside India.", "BlackWatch-এর যাঁদের কাজে লাগে, শুধু তাঁরা। ডেটাবেস আর ফাইল রাখে Supabase, ওয়েবসাইট চলে একটা হোস্টিং কোম্পানির সার্ভারে, আর Google লগইন সামলায় Google। তাদের কম্পিউটার ভারতের বাইরেও হতে পারে।"),
      x("Anyone who has a certificate's code can see the student's name, the course and the dates. That is what makes the certificate checkable.", "সার্টিফিকেটের কোড যার কাছে আছে, সে ছাত্রের নাম, কোর্স আর তারিখ দেখতে পায়। তাতেই সার্টিফিকেট যাচাই করা যায়।"),
      x("We give data to the police or a court only when the law requires it.", "আইন বাধ্য করলে তবেই পুলিশ বা আদালতকে তথ্য দিই।"),
    ] },
    { h: x("How long", "কতদিন রাখি"), p: [
      x("While your account is open, and for one year after you ask us to close it or stop using it. Bills are kept as long as tax law asks. Certificate records are kept so that the certificate can still be checked, unless you ask us to remove yours.", "যতদিন অ্যাকাউন্ট আছে, আর বন্ধ করতে বলার বা ব্যবহার থামানোর পরে এক বছর। বিল রাখি কর আইন যতদিন বলে। সার্টিফিকেটের হিসেব রাখি যাতে পরেও যাচাই করা যায়, তবে আপনি চাইলে মুছে দিই।"),
    ] },
    { h: x("How we protect it", "কীভাবে সুরক্ষিত রাখি"), p: [
      x("The site uses an encrypted connection. Each person can open only their own records. CVs are in private storage. No system is perfectly safe: if your data is ever exposed, we will tell you and the authorities as the law requires.", "সাইটের সংযোগ এনক্রিপ্ট করা। প্রত্যেকে শুধু নিজের তথ্য খুলতে পারেন। CV থাকে ব্যক্তিগত ভাণ্ডারে। কোনও ব্যবস্থাই ১০০% নিরাপদ নয়: কখনও আপনার তথ্য ফাঁস হলে আইন মেনে আপনাকে আর কর্তৃপক্ষকে জানাব।"),
    ] },
    { h: x("Cookies", "কুকি"), p: [
      x("Only the ones the site needs: one that keeps you logged in, and two that remember your language and light or dark screen. There are no advertising or tracking cookies.", "শুধু যেগুলো সাইটের দরকার: একটা আপনাকে লগইন রাখে, দুটো ভাষা আর আলো-অন্ধকার পর্দা মনে রাখে। বিজ্ঞাপন বা নজরদারির কুকি নেই।"),
    ] },
    { h: x("What you can ask for", "আপনি কী চাইতে পারেন"), p: [
      x(`You can ask to see your data, correct it, delete it with your account, or take back your agreement. Write to ${MAIL} from the email of your account. We answer within 30 days.`, `নিজের তথ্য দেখতে, ঠিক করতে, অ্যাকাউন্টসহ মুছতে, বা সম্মতি ফিরিয়ে নিতে পারেন। অ্যাকাউন্টের ইমেল থেকে ${MAIL}-এ লিখুন। ৩০ দিনের মধ্যে উত্তর দেব।`),
      x(`Complaints go to the owner, Debjit Sarkar: ${MAIL}, ${TEL}. If our answer does not settle it, you can go to the Data Protection Board of India.`, `অভিযোগ জানান মালিক দেবজিৎ সরকারকে: ${MAIL}, ${TEL}। তাতেও না মিটলে Data Protection Board of India-র কাছে যেতে পারেন।`),
    ] },
    { h: x("Under 18", "১৮-র কম বয়স হলে"), p: [
      x("You must be 18 or older to make an account. If you are younger, a parent or guardian has to write to us first.", "অ্যাকাউন্ট খুলতে বয়স অন্তত ১৮ হতে হবে। কম হলে আগে মা, বাবা বা অভিভাবককে আমাদের লিখতে হবে।"),
    ] },
    { h: x("Changes", "বদল হলে"), p: [
      x("If we change this policy in a way that matters, we ask you to agree again when you next log in.", "পলিসিতে গুরুত্বপূর্ণ কিছু বদলালে পরের লগইনে আবার আপনার সম্মতি চাইব।"),
    ] },
  ],
};

export const TERMS: LegalDoc = {
  title: x("Terms of use", "ব্যবহারের শর্ত"),
  intro: x("These terms are between you and BlackWatch Technologies when you use this website or your page on it.", "এই ওয়েবসাইট বা এখানে আপনার পাতা ব্যবহার করলে আপনার আর BlackWatch Technologies-এর মধ্যে এই শর্তগুলো চলবে।"),
  parts: [
    { h: x("Your account", "আপনার অ্যাকাউন্ট"), p: [
      x("Give your true name, email and phone number. Keep your password to yourself. Tell us at once if someone else has used your account.", "সঠিক নাম, ইমেল আর ফোন নম্বর দিন। পাসওয়ার্ড কাউকে দেবেন না। অন্য কেউ অ্যাকাউন্ট ব্যবহার করলে সঙ্গে সঙ্গে জানান।"),
    ] },
    { h: x("Clients", "ক্লায়েন্ট"), p: [
      x("Prices on the website are starting prices. The price, the work and the dates that count are the ones we give you in writing. Asking for a demo is free and does not bind you to buy.", "ওয়েবসাইটের দাম শুরুর দাম। লিখিতভাবে যে দাম, কাজ আর তারিখ দিই, সেটাই চূড়ান্ত। ডেমো চাওয়া বিনামূল্যে, কিনতেই হবে এমন নয়।"),
    ] },
    { h: x("Students", "ছাত্রছাত্রী"), p: [
      x("Applying does not guarantee a place. We check your details first, then give you a project. You can run one course at a time.", "আবেদন করলেই জায়গা নিশ্চিত নয়। আগে তথ্য যাচাই করি, তার পরে প্রজেক্ট দিই। একসঙ্গে একটাই কোর্স চলে।"),
      x("The work must be your own. We issue a certificate only after we have checked the finished project. We can cancel a certificate that was got with copied work or false details.", "কাজ নিজের হতে হবে। শেষ করা প্রজেক্ট দেখে তবেই সার্টিফিকেট দিই। নকল কাজ বা ভুল তথ্যে নেওয়া সার্টিফিকেট আমরা বাতিল করতে পারি।"),
      x("An internship here is training. It is not a job, and it does not promise a salary or a job later. What you build in it stays yours.", "এখানে ইন্টার্নশিপ মানে শেখা। এটা চাকরি নয়, বেতন বা পরে চাকরির প্রতিশ্রুতিও নয়। যা বানাবে, তা তোমারই থাকবে।"),
    ] },
    { h: x("What is not allowed", "যা করা যাবে না"), p: [
      x("Do not try to open other people's records, break or overload the site, upload harmful files, pretend to be someone else, or post anything illegal. We can close an account that does.", "অন্যের তথ্য খোলার চেষ্টা, সাইট ভাঙা বা অচল করা, ক্ষতিকর ফাইল দেওয়া, অন্য কারও পরিচয় নেওয়া, বা বেআইনি কিছু দেওয়া যাবে না। করলে অ্যাকাউন্ট বন্ধ করে দিতে পারি।"),
    ] },
    { h: x("If something goes wrong", "কিছু গোলমাল হলে"), p: [
      x("We work to keep the site running and correct, but it can be down or contain mistakes. As far as the law allows, we are not responsible for losses that come from that. Nothing here takes away rights the law gives you as a consumer.", "সাইট চালু আর সঠিক রাখার চেষ্টা করি, তবু বন্ধ থাকতে বা ভুল থাকতে পারে। আইন যতটা অনুমতি দেয়, তার ফলে হওয়া ক্ষতির দায় আমাদের নয়। ক্রেতা হিসেবে আইন আপনাকে যে অধিকার দিয়েছে, তা এতে কমে না।"),
    ] },
    { h: x("Law", "আইন"), p: [
      x("Indian law applies. Disputes go to the courts of West Bengal.", "ভারতীয় আইন চলবে। বিবাদ হলে পশ্চিমবঙ্গের আদালতে মিটবে।"),
      x(`Questions: ${MAIL}, ${TEL}.`, `প্রশ্ন থাকলে: ${MAIL}, ${TEL}।`),
    ] },
  ],
};
