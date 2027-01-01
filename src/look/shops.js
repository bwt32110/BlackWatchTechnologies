export const say2 = (t, e) => ({
  en: t,
  bn: e,
});

export const shot = (t, e, n, r = false) => ({
  src: `/screens/${t}.webp`,
  alt: say2(e, n),
  tall: r,
});

export const FROM_14999 = say2("from ₹14,999", "₹14,999 থেকে");

export const AFTER_DEMO = say2("Price after a free demo", "ফ্রি ডেমোর পরে দাম");

export const SHOPS = [
  {
    slug: "oil-mill",
    short: say2("Oil mill", "তেল মিল"),
    name: say2("Oil mill software", "তেল মিলের সফটওয়্যার"),
    line: say2(
      "Weigh the seed, see what each litre really cost, print the GST bill. It works without internet.",
      "বীজ ওজন করুন, প্রতি লিটারের আসল খরচ দেখুন, GST বিল ছাপুন। ইন্টারনেট ছাড়াই চলে।",
    ),
    price: FROM_14999,
    runs: say2("Windows computer, with a phone app. Bengali and English.", "Windows কম্পিউটারে চলে, সঙ্গে ফোনের অ্যাপ। বাংলা ও ইংরেজি।"),
    cover: "/screens/oil-mill/stock-en.webp",
    coverBn: "/screens/oil-mill/stock-bn.webp",
    phone: "/screens/oil-mill/phone-stock-en.webp",
    phoneBn: "/screens/oil-mill/phone-stock-bn.webp",
    close: say2("/screens/oil-mill/tank-en.webp", "/screens/oil-mill/tank-bn.webp"),
    points: [
      {
        h: say2("Pay for seed, not for the bag", "বীজের দাম দিন, বস্তার নয়"),
        p: say2(
          "Bag weight and moisture come off the gross weight before the farmer's bill is made.",
          "মোট ওজন থেকে বস্তা আর ভেজা বাদ যায়, তার পরে চাষির হিসেব হয়।",
        ),
      },
      {
        h: say2("The cost of one litre", "এক লিটারের খরচ"),
        p: say2(
          "Seed, crushing and the money from the cake go into one figure. You set the profit on top.",
          "বীজ, পেষাই আর খোল বিক্রির টাকা মিলিয়ে একটাই অঙ্ক। তার উপরে লাভ আপনি ঠিক করেন।",
        ),
      },
      {
        h: say2("Every tank, every tin", "প্রতিটা ট্যাংক, প্রতিটা টিন"),
        p: say2(
          "See the litres in each tank, what came in from crushing today and what went into bottles.",
          "কোন ট্যাংকে কত লিটার, আজ পেষাই থেকে কত এল, বোতলে কত গেল, সব দেখা যায়।",
        ),
      },
      {
        h: say2("GST bill and khata", "GST বিল আর খাতা"),
        p: say2(
          "UPI QR on the bill, old dues beside the customer's name, and exports for GSTR-1, Excel and Tally.",
          "বিলে UPI QR, খদ্দেরের নামের পাশে আগের বাকি, আর GSTR-1, Excel ও Tally-র জন্য এক্সপোর্ট।",
        ),
      },
    ],
    shots: [
      shot("oil-mill/stock-en", "Oil in each tank", "কোন ট্যাংকে কত তেল"),
      shot("oil-mill/home-en", "The mill's day on one screen", "মিলের সারাদিন এক স্ক্রিনে"),
      shot("oil-mill/billing-en", "Making a bill", "বিল করা"),
      shot("oil-mill/stock-bn", "In Bengali: oil in each tank", "বাংলায়: কোন ট্যাংকে কত তেল"),
      shot("oil-mill/home-bn", "In Bengali: the mill's day", "বাংলায়: মিলের সারাদিন"),
      shot("oil-mill/billing-bn", "In Bengali: making a bill", "বাংলায়: বিল করা"),
      shot("oil-mill/pricing-en", "What a litre costs", "এক লিটারের খরচ"),
      shot("oil-mill/production-en", "A batch of crushing", "এক ব্যাচ পেষাই"),
      shot("oil-mill/reports-en", "Reports and GST", "রিপোর্ট ও GST"),
      shot("oil-mill/purchase-en", "Buying seed from a farmer", "চাষির কাছে বীজ কেনা"),
      shot("oil-mill/packing-en", "Filling bottles and tins", "বোতল ও টিনে ভরা"),
      shot("oil-mill/ledger-en", "A farmer's khata", "চাষির খাতা"),
      shot("oil-mill/bills-en", "Old bills", "পুরনো বিল"),
      shot("oil-mill/phone-stock-en", "Tanks on a phone", "ফোনে ট্যাংক", true),
      shot("oil-mill/phone-pricing-en", "Cost on a phone", "ফোনে খরচের হিসেব", true),
    ],
    till: "oil-mill",
  },
  {
    slug: "hardware",
    short: say2("Hardware", "হার্ডওয়্যার"),
    name: say2("Hardware shop software", "হার্ডওয়্যার দোকানের সফটওয়্যার"),
    line: say2(
      "Type balti, বালতি or bucket and the same product comes up. Sell it by the foot, the kilo or the piece.",
      "balti, বালতি বা bucket যাই লিখুন, একই মাল আসবে। ফুট, কেজি বা পিস, যেভাবে খুশি বেচুন।",
    ),
    price: FROM_14999,
    runs: say2("Phone, tablet or computer. Keeps working when the internet stops.", "ফোন, ট্যাব বা কম্পিউটার। ইন্টারনেট চলে গেলেও কাজ চলে।"),
    cover: "/screens/hardware/bill.webp",
    phone: "/screens/hardware/phone-home.webp",
    points: [
      {
        h: say2("Three ways to spell, one product", "তিন বানান, একটাই মাল"),
        p: say2("Search in Bengali, English or Bengali typed in English letters.", "বাংলা, ইংরেজি বা ইংরেজি হরফে বাংলা, যেভাবে খুশি খুঁজুন।"),
      },
      {
        h: say2("Pipe by the foot, nails by the kilo", "পাইপ ফুটে, পেরেক কেজিতে"),
        p: say2(
          "Each product keeps its own unit, and stock goes down by the same unit.",
          "প্রতিটা মালের নিজের মাপ থাকে, স্টকও সেই মাপেই কমে।",
        ),
      },
      {
        h: say2("Khata that adds itself up", "নিজে নিজে যোগ হওয়া খাতা"),
        p: say2("Dues, part payments and the full history of each contractor.", "প্রতিটা মিস্ত্রি বা ঠিকাদারের বাকি, আংশিক জমা আর পুরো হিসেব।"),
      },
      {
        h: say2("Staff see the price, not your profit", "কর্মচারী দাম দেখে, লাভ নয়"),
        p: say2(
          "Cost price and profit stay with the owner. Every change in stock has a name and a reason.",
          "কেনা দাম আর লাভ শুধু মালিক দেখেন। স্টকের প্রতিটা বদলে নাম আর কারণ থাকে।",
        ),
      },
    ],
    shots: [
      shot("hardware/bill", "Making a bill", "বিল করা"),
      shot("hardware/home", "Today in the shop", "আজকের দোকান"),
      shot("hardware/products", "Products and stock", "মাল ও স্টক"),
      shot("hardware/bill-bn", "In Bengali: making a bill", "বাংলায়: বিল করা"),
      shot("hardware/products-bn", "In Bengali: products and stock", "বাংলায়: মাল ও স্টক"),
      shot("hardware/customers-bn", "In Bengali: who owes how much", "বাংলায়: কার কত বাকি"),
      shot("hardware/customers", "Who owes how much", "কার কত বাকি"),
      shot("hardware/reports", "Sales, GST and profit", "বিক্রি, GST ও লাভ"),
      shot("hardware/bills", "Every bill", "সব বিল"),
      shot("hardware/purchases", "Purchases and suppliers", "মাল কেনা ও মহাজন"),
      shot("hardware/daybook", "The day's cash", "দিনের হিসেব"),
      shot("hardware/phone-home", "The shop on a phone", "ফোনে দোকান", true),
      shot("hardware/phone-products", "Stock on a phone", "ফোনে স্টক", true),
      shot("hardware/phone-bill", "A bill on a phone", "ফোনে বিল", true),
      shot("hardware/phone-customers", "Khata on a phone", "ফোনে খাতা", true),
    ],
    till: "hardware",
  },
  {
    slug: "restaurant",
    short: say2("Restaurant", "রেস্টুরেন্ট"),
    name: say2("Restaurant software", "রেস্টুরেন্টের সফটওয়্যার"),
    line: say2(
      "Take the order at the table. The kitchen sees it at once, and the bill splits when friends ask.",
      "টেবিলেই অর্ডার নিন। রান্নাঘর সঙ্গে সঙ্গে দেখে, আর বন্ধুরা চাইলে বিল ভাগ হয়ে যায়।",
    ),
    price: FROM_14999,
    runs: say2(
      "Phone for the waiter, screen for the kitchen, printer for the bill.",
      "ওয়েটারের হাতে ফোন, রান্নাঘরে স্ক্রিন, বিলের জন্য প্রিন্টার।",
    ),
    cover: "/screens/restaurant/tables.webp",
    phone: "/screens/restaurant/phone-tables.webp",
    points: [
      {
        h: say2("See every table", "সব টেবিল এক নজরে"),
        p: say2(
          "Free, eating or waiting for the bill, with the amount so far.",
          "কোনটা খালি, কোথায় খাওয়া চলছে, কে বিল চাইছে, এখন পর্যন্ত কত হয়েছে।",
        ),
      },
      {
        h: say2("New, cooking, ready", "নতুন, রান্না হচ্ছে, তৈরি"),
        p: say2(
          "The kitchen moves each order along, so nobody shouts across the room.",
          "রান্নাঘর প্রতিটা অর্ডার এগিয়ে দেয়, চেঁচিয়ে জিজ্ঞেস করতে হয় না।",
        ),
      },
      {
        h: say2("Dine in, parcel, delivery", "বসে খাওয়া, পার্সেল, ডেলিভারি"),
        p: say2("One menu for all three, with service charge only where you want it.", "তিনটের জন্য একটাই মেনু, সার্ভিস চার্জ শুধু যেখানে চান।"),
      },
      {
        h: say2("Split the bill", "বিল ভাগ"),
        p: say2(
          "Tick the dishes each friend had and make a separate bill for each.",
          "কে কোন পদ খেয়েছে সেগুলোয় টিক দিন, প্রত্যেকের আলাদা বিল হবে।",
        ),
      },
    ],
    shots: [
      shot("restaurant/tables", "All the tables", "সব টেবিল"),
      shot("restaurant/order", "Taking an order", "অর্ডার নেওয়া"),
      shot("restaurant/kitchen", "The kitchen screen", "রান্নাঘরের স্ক্রিন"),
      shot("restaurant/home-bn", "In Bengali: today in the restaurant", "বাংলায়: আজকের রেস্টুরেন্ট"),
      shot("restaurant/menu-bn", "In Bengali: the menu and prices", "বাংলায়: মেনু ও দাম"),
      shot("restaurant/bills-bn", "In Bengali: every bill", "বাংলায়: সব বিল"),
      shot("restaurant/makebill", "Making the bill", "বিল করা"),
      shot("restaurant/home", "Today in the restaurant", "আজকের রেস্টুরেন্ট"),
      shot("restaurant/menu", "The menu and prices", "মেনু ও দাম"),
      shot("restaurant/bills", "Every bill", "সব বিল"),
      shot("restaurant/daybook", "The day's cash", "দিনের হিসেব"),
      shot("restaurant/phone-tables", "Tables on a phone", "ফোনে টেবিল", true),
      shot("restaurant/phone-kitchen", "Kitchen on a phone", "ফোনে রান্নাঘর", true),
      shot("restaurant/phone-menu", "Menu on a phone", "ফোনে মেনু", true),
    ],
    till: "restaurant",
  },
  {
    slug: "pharmacy",
    short: say2("Pharmacy", "ওষুধের দোকান"),
    name: say2("Pharmacy billing software", "ওষুধের দোকানের সফটওয়্যার"),
    line: say2(
      "Batch and expiry stay with every strip. Whatever expires soon is already on one list.",
      "প্রতিটা পাতার সঙ্গে ব্যাচ আর মেয়াদ থাকে। যার মেয়াদ ফুরোচ্ছে, সেগুলো এক তালিকায়।",
    ),
    price: FROM_14999,
    runs: say2("Phone, tablet or computer. Keeps working when the internet stops.", "ফোন, ট্যাব বা কম্পিউটার। ইন্টারনেট চলে গেলেও কাজ চলে।"),
    cover: "/screens/pharmacy/bill.webp",
    phone: "/screens/pharmacy/phone-products.webp",
    points: [
      {
        h: say2("Expiry you cannot miss", "মেয়াদ চোখ এড়াবে না"),
        p: say2(
          "Medicines close to their date carry a mark, and expired ones have their own list.",
          "মেয়াদ ফুরোতে চলা ওষুধে চিহ্ন থাকে, মেয়াদ-পেরোনো ওষুধের আলাদা তালিকা।",
        ),
      },
      {
        h: say2("Brand, salt or rack", "ব্র্যান্ড, সল্ট বা তাক"),
        p: say2("Search by any of them, in English or Bengali.", "যেটা দিয়ে খুশি খুঁজুন, ইংরেজি বা বাংলায়।"),
      },
      {
        h: say2("Schedule H and H1", "শিডিউল H ও H1"),
        p: say2(
          "The bill asks for the doctor and the patient when the medicine needs it.",
          "যে ওষুধে দরকার, সেখানে বিল নিজেই ডাক্তার আর রোগীর নাম চায়।",
        ),
      },
      {
        h: say2("Regular patients", "নিয়মিত রোগী"),
        p: say2("Old bills and dues open with the patient's name.", "রোগীর নাম দিলেই পুরনো বিল আর বাকি দেখা যায়।"),
      },
    ],
    shots: [
      shot("pharmacy/bill", "Schedule H asks for the doctor", "শিডিউল H ডাক্তারের নাম চায়"),
      shot("pharmacy/products", "Batch, expiry and stock", "ব্যাচ, মেয়াদ ও স্টক"),
      shot("pharmacy/home", "Today in the shop", "আজকের দোকান"),
      shot("pharmacy/bill-bn", "In Bengali: schedule H asks for the doctor", "বাংলায়: শিডিউল H ডাক্তারের নাম চায়"),
      shot("pharmacy/products-bn", "In Bengali: batch, expiry and stock", "বাংলায়: ব্যাচ, মেয়াদ ও স্টক"),
      shot("pharmacy/customers-bn", "In Bengali: patients and dues", "বাংলায়: রোগী ও বাকি"),
      shot("pharmacy/reports", "Sales, GST and profit", "বিক্রি, GST ও লাভ"),
      shot("pharmacy/customers", "Patients and dues", "রোগী ও বাকি"),
      shot("pharmacy/bills", "Every bill", "সব বিল"),
      shot("pharmacy/daybook", "The day's cash", "দিনের হিসেব"),
      shot("pharmacy/phone-products", "Medicines on a phone", "ফোনে ওষুধ", true),
      shot("pharmacy/phone-home", "The shop on a phone", "ফোনে দোকান", true),
      shot("pharmacy/phone-bill", "A bill on a phone", "ফোনে বিল", true),
    ],
  },
  {
    slug: "school",
    short: say2("School", "স্কুল"),
    name: say2("Gyandeep, school software", "জ্ঞানদীপ, স্কুলের সফটওয়্যার"),
    line: say2(
      "Attendance, fees, exams and routine for the school. A separate app each for the teacher, the parent and the student.",
      "স্কুলের জন্য হাজিরা, ফি, পরীক্ষা আর রুটিন। শিক্ষক, অভিভাবক আর ছাত্রের জন্য আলাদা আলাদা অ্যাপ।",
    ),
    price: say2("from ₹19,999", "₹19,999 থেকে"),
    runs: say2("Website, Android and iPhone. Bengali, English and Hindi.", "ওয়েবসাইট, Android ও iPhone। বাংলা, ইংরেজি ও হিন্দি।"),
    cover: "/screens/school/home.webp",
    phone: "/screens/school/phone-parent.webp",
    points: [
      {
        h: say2("Attendance from a phone", "ফোন থেকে হাজিরা"),
        p: say2(
          "The class teacher taps the absent names. The parent sees it the same morning.",
          "ক্লাস টিচার শুধু অনুপস্থিতদের নামে চাপ দেন। অভিভাবক সেই সকালেই দেখেন।",
        ),
      },
      {
        h: say2("Fees go straight to the school", "ফি সরাসরি স্কুলে"),
        p: say2(
          "Parents pay by UPI into the school's own account. The money never passes through us.",
          "অভিভাবক UPI-তে স্কুলের নিজের অ্যাকাউন্টে টাকা দেন। টাকা আমাদের হাত ঘুরে যায় না।",
        ),
      },
      {
        h: say2("Exams and report cards", "পরীক্ষা ও রিপোর্ট কার্ড"),
        p: say2(
          "Teachers enter marks for their own subject, then the school gives out the report cards.",
          "শিক্ষকরা নিজের বিষয়ের নম্বর বসান, তার পরে স্কুল রিপোর্ট কার্ড দেয়।",
        ),
      },
      {
        h: say2("Study at home", "বাড়িতে পড়া"),
        p: say2(
          "Lessons, practice and doubts in Bengali, with a lamp that burns brighter as a chapter gets clearer.",
          "বাংলায় পাঠ, অনুশীলন আর প্রশ্ন। অধ্যায় যত পরিষ্কার হয়, প্রদীপ তত উজ্জ্বল হয়।",
        ),
      },
    ],
    shots: [
      shot("school/home", "The headmaster's morning", "প্রধান শিক্ষকের সকাল"),
      shot("school/classes", "Who is here today", "আজ কে এসেছে"),
      shot("school/exams", "Exams and marks", "পরীক্ষা ও নম্বর"),
      shot("school/fees", "Fees to check", "ফি মেলানো"),
      shot("school/phone-teacher", "Teacher: attendance", "শিক্ষক: হাজিরা", true),
      shot("school/phone-parent", "Parent: one child's week", "অভিভাবক: সন্তানের সপ্তাহ", true),
      shot("school/phone-student", "Student: today's work", "ছাত্র: আজকের পড়া", true),
      shot("school/phone-progress", "Student: progress", "ছাত্র: অগ্রগতি", true),
    ],
  },
  {
    slug: "hospital",
    short: say2("Hospital", "হাসপাতাল"),
    name: say2("Rekha, hospital software", "রেখা, হাসপাতালের সফটওয়্যার"),
    line: say2(
      "Reception to discharge on the hospital's own network. The allergy shows before the medicine is given.",
      "রিসেপশন থেকে ছুটি, সব হাসপাতালের নিজের নেটওয়ার্কে। ওষুধ দেওয়ার আগেই অ্যালার্জি দেখা যায়।",
    ),
    price: AFTER_DEMO,
    runs: say2(
      "Any computer or phone inside the hospital. English, Hindi and Bengali.",
      "হাসপাতালের ভিতরের যে কোনও কম্পিউটার বা ফোন। ইংরেজি, হিন্দি ও বাংলা।",
    ),
    cover: "/screens/hospital/beds.webp",
    phone: "/screens/hospital/phone-patient-en.webp",
    phoneBn: "/screens/hospital/phone-patient-bn.webp",
    points: [
      {
        h: say2("A report cannot get lost", "রিপোর্ট হারায় না"),
        p: say2(
          "It stays on the doctor's list until the doctor writes what was done.",
          "ডাক্তার কী করলেন সেটা না লেখা পর্যন্ত রিপোর্ট তাঁর তালিকায় থাকে।",
        ),
      },
      {
        h: say2("The right patient", "ঠিক রোগী"),
        p: say2(
          "The nurse scans the wristband. If it is another patient, Rekha stops her.",
          "নার্স হাতের ব্যান্ড স্ক্যান করেন। অন্য রোগী হলে রেখা আটকে দেয়।",
        ),
      },
      {
        h: say2("Beds and ICU, live", "বেড ও ICU, এই মুহূর্তের"),
        p: say2(
          "Free, taken, being cleaned, going home. Counted by a person, with the time.",
          "কোনটা খালি, কোনটা ভর্তি, কে বাড়ি যাচ্ছে। কে কখন গুনেছেন সেটাও লেখা থাকে।",
        ),
      },
      {
        h: say2("Every counter in one place", "সব কাউন্টার এক জায়গায়"),
        p: say2(
          "Pharmacy, laboratory, radiology, insurance, operations, store, salaries and accounts.",
          "ফার্মেসি, ল্যাব, রেডিওলজি, বিমা, অপারেশন, স্টোর, বেতন ও হিসেব।",
        ),
      },
    ],
    shots: [
      shot("hospital/beds", "Beds and ICU", "বেড ও ICU"),
      shot("hospital/reports", "Reports waiting for a doctor", "ডাক্তারের অপেক্ষায় রিপোর্ট"),
      shot("hospital/allergy", "The allergy warning", "অ্যালার্জির সতর্কতা"),
      shot("hospital/beds-bn", "In Bengali: beds and ICU", "বাংলায়: বেড ও ICU"),
      shot("hospital/desk-bn", "In Bengali: reception and the queue", "বাংলায়: রিসেপশন ও লাইন"),
      shot("hospital/cashier-bn", "In Bengali: cashier", "বাংলায়: ক্যাশিয়ার"),
      shot("hospital/rx", "Writing a prescription", "প্রেসক্রিপশন লেখা"),
      shot("hospital/owner", "The owner's day", "মালিকের সারাদিন"),
      shot("hospital/desk", "Reception and the queue", "রিসেপশন ও লাইন"),
      shot("hospital/cashier", "Cashier", "ক্যাশিয়ার"),
      shot("hospital/lab", "Laboratory samples", "ল্যাবের নমুনা"),
      shot("hospital/pharmacy", "Medicines in stock", "ওষুধের স্টক"),
      shot("hospital/store", "Store", "স্টোর"),
      shot("hospital/staff", "Who came to work", "কে কাজে এসেছে"),
      shot("hospital/accounts", "Money owed to suppliers", "সাপ্লায়ারের পাওনা"),
      shot("hospital/phone-patient-en", "The patient's own page", "রোগীর নিজের পাতা", true),
      shot("hospital/phone-queue", "The doctor's queue", "ডাক্তারের লাইন", true),
      shot("hospital/phone-stop", "Scan before giving a medicine", "ওষুধের আগে স্ক্যান", true),
    ],
  },
  {
    slug: "mlm",
    short: say2("Direct selling", "ডাইরেক্ট সেলিং"),
    name: say2("Direct selling (MLM) software", "ডাইরেক্ট সেলিং (MLM) সফটওয়্যার"),
    line: say2(
      "Each product sale sends commission up the chain, and every member can see how much and why.",
      "প্রতিটা মাল বিক্রির কমিশন ধাপে ধাপে উপরে যায়। কত আর কেন, প্রতিটা সদস্য নিজে দেখতে পান।",
    ),
    price: AFTER_DEMO,
    runs: say2(
      "Website for members and a separate one for the office. Bengali and English.",
      "সদস্যদের জন্য এক ওয়েবসাইট, অফিসের জন্য আলাদা। বাংলা ও ইংরেজি।",
    ),
    cover: "/screens/mlm/admin.webp",
    phone: "/screens/mlm/phone-member.webp",
    points: [
      {
        h: say2("Set the percent once", "একবার শতাংশ বসান"),
        p: say2(
          "A percent for each level and a limit on the total. The next order uses it.",
          "প্রতিটা ধাপের শতাংশ আর মোটের সীমা। পরের অর্ডার থেকেই চালু।",
        ),
      },
      {
        h: say2("Commission on sales, not on joining", "কমিশন বিক্রিতে, যোগ দেওয়ায় নয়"),
        p: say2("Every rupee points back to a product order.", "প্রতিটা টাকার পিছনে একটা মালের অর্ডার থাকে।"),
      },
      {
        h: say2("Withdrawals with TDS", "TDS কেটে টাকা তোলা"),
        p: say2(
          "Requests wait in one list, with KYC checked and the tax already taken off.",
          "সব আবেদন এক তালিকায়, KYC দেখা আর কর কাটা হয়ে থাকে।",
        ),
      },
      {
        h: say2("The whole team as a picture", "পুরো টিম ছবির মতো"),
        p: say2("Members turn the tree and tap a person to see their sales.", "সদস্য গাছটা ঘুরিয়ে কারও উপর চাপ দিলেই তাঁর বিক্রি দেখেন।"),
      },
    ],
    shots: [
      shot("mlm/member", "A member's wallet and team", "সদস্যের ওয়ালেট ও টিম"),
      shot("mlm/admin", "The office overview", "অফিসের সারাংশ"),
      shot("mlm/commission", "The commission plan", "কমিশনের নিয়ম"),
      shot("mlm/admin-bn", "In Bengali: the office overview", "বাংলায়: অফিসের সারাংশ"),
      shot("mlm/commission-bn", "In Bengali: the commission plan", "বাংলায়: কমিশনের নিয়ম"),
      shot("mlm/orders-bn", "In Bengali: orders", "বাংলায়: অর্ডার"),
      shot("mlm/payouts", "Withdrawals to pay", "টাকা তোলার আবেদন"),
      shot("mlm/reports", "Reports", "রিপোর্ট"),
      shot("mlm/shop", "The member's shop", "সদস্যের দোকান"),
      shot("mlm/wallet", "Every rupee of commission", "কমিশনের প্রতিটা টাকা"),
      shot("mlm/members", "Members and KYC", "সদস্য ও KYC"),
      shot("mlm/orders", "Orders", "অর্ডার"),
      shot("mlm/products", "Products", "মাল"),
      shot("mlm/phone-member", "Member's phone", "সদস্যের ফোন", true),
      shot("mlm/phone-admin", "Office on a phone", "ফোনে অফিস", true),
      shot("mlm/phone-team", "The team on a phone", "ফোনে টিম", true),
      shot("mlm/phone-wallet", "Wallet on a phone", "ফোনে ওয়ালেট", true),
    ],
  },
  {
    slug: "custom",
    short: say2("Yours", "আপনার"),
    name: say2("Software made for you", "আপনার জন্য বানানো সফটওয়্যার"),
    line: say2(
      "Your business is not on this street yet? Tell us how it runs. We show you a sample with your name on it, then build it.",
      "আপনার ব্যবসা এই রাস্তায় নেই? কীভাবে চলে বলুন। আগে আপনার নাম বসানো একটা নমুনা দেখাব, তার পরে বানাব।",
    ),
    price: AFTER_DEMO,
    runs: say2("Website, phone app or computer, whichever your work needs.", "ওয়েবসাইট, ফোনের অ্যাপ বা কম্পিউটার, আপনার কাজে যেটা লাগে।"),
    cover: "/screens/custom/saas.webp",
    points: [
      {
        h: say2("One screen for all branches", "সব শাখা এক স্ক্রিনে"),
        p: say2("Billing, stock and dues for every shop, godown or van you run.", "আপনার প্রতিটা দোকান, গোডাউন বা গাড়ির বিল, স্টক আর বাকি।"),
      },
      {
        h: say2("Join the papers you already have", "যা আছে, সেগুলো জোড়া"),
        p: say2(
          "Excel sheets, WhatsApp orders and the bank statement come together as one report.",
          "Excel, WhatsApp-এর অর্ডার আর ব্যাংকের হিসেব মিলে একটা রিপোর্ট।",
        ),
      },
      {
        h: say2("A login for each agent", "প্রতিটা এজেন্টের আলাদা লগইন"),
        p: say2("Agents see their own rates and orders. You see all of them.", "এজেন্ট নিজের রেট আর অর্ডার দেখেন। আপনি দেখেন সবারটা।"),
      },
      {
        h: say2("In your language", "আপনার ভাষায়"),
        p: say2(
          "Bengali, English or both, with the words your staff already use.",
          "বাংলা, ইংরেজি বা দুটোই, আপনার কর্মচারীরা যে শব্দ বলেন সেই শব্দে।",
        ),
      },
    ],
    shots: [
      shot("custom/saas", "A sample: every agent on one platform", "নমুনা: সব এজেন্ট এক প্ল্যাটফর্মে"),
      shot("custom/pipeline", "A sample: every sale in one report", "নমুনা: সব বিক্রি এক রিপোর্টে"),
      shot("custom/erp", "A sample: all branches on one screen", "নমুনা: সব শাখা এক স্ক্রিনে"),
    ],
  },
];

export const findShop = (t) => SHOPS.find((e) => e.slug === t);

export const streetPhoto = (t, e = false) => `/ride/${e ? "w" : "t"}/${SHOPS.findIndex((n) => n.slug === t) + 1}-00.webp`;

export const CLIENT_SITES = [
  {
    name: "Hotel Khoai",
    what: say2(
      "Menu, gallery and table reservations for a restaurant in Orgram, Bardhaman.",
      "বর্ধমানের ওড়গ্রামের একটা রেস্টুরেন্টের মেনু, গ্যালারি আর টেবিল রিজার্ভেশন।",
    ),
    url: "https://hotelkhoai.co.in",
    image: "/work/hotel-khoai.webp",
  },
];

export const MORE_WORK = [
  {
    name: "Khoai food ordering",
    what: say2("Menu, cart and delivery app", "মেনু, কার্ট ও ডেলিভারি অ্যাপ"),
  },
  {
    name: "Astroking",
    what: say2("Astrology app with AI answers", "AI উত্তরসহ জ্যোতিষের অ্যাপ"),
  },
  {
    name: "HZ IT Company",
    what: say2("Company website", "কোম্পানির ওয়েবসাইট"),
    url: "https://hzitcompany.com",
  },
];
