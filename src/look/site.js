export const both = (t, e) => ({
  en: t,
  bn: e,
});

export const CONTACT = {
  phone: "+91 89183 68960",
  phoneHref: "tel:+918918368960",
  alt: "+91 94756 53294",
  altHref: "tel:+919475653294",
  email: "technologiesblackwatch@gmail.com",
  wa: "918918368960",
  site: "blackwatchtechnologies.in",
  udyam: "UDYAM-WB-02-0058922",
  owner: both("Debjit Sarkar", "দেবজিৎ সরকার"),
  linkedin: "https://www.linkedin.com/company/blackwatch-technologies",
  github: "https://github.com/blackwatch-tech",
};

export const NAV = [
  {
    href: "/work",
    name: both("Work", "আমাদের কাজ"),
  },
  {
    href: "/services",
    name: both("Prices", "দাম"),
  },
  {
    href: "/student",
    name: both("Students", "ছাত্রছাত্রী"),
  },
  {
    href: "/about",
    name: both("About", "আমরা কে"),
  },
  {
    href: "/contact",
    name: both("Contact", "যোগাযোগ"),
  },
];

export const waLink = (t, e = CONTACT.wa) => `https://wa.me/${e}?text=${encodeURIComponent(t)}`;

export function waNumber(t) {
  let e = (t ?? "").replace(/\D/g, "").replace(/^0+/, "");
  return e.length === 10 ? `91${e}` : e.length >= 11 && e.length <= 13 ? e : null;
}

export const isEmail = (t) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t);

export const isPhone = (t) => waNumber(t) !== null;

export const SNOW = true;
