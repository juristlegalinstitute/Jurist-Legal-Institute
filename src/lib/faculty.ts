export type FacultyCategoryId =
  | "distinguished"
  | "supreme-court"
  | "judge-court"
  | "legal-drafting"
  | "advocate-clerk"
  | "banking"
  | "media"
  | "draft-survey";

export type FacultyCategory = {
  id: FacultyCategoryId;
  serial: number;
  title: { en: string; bn: string };
  subtitle?: { en: string; bn: string };
};

export type FacultyMember = {
  id: string;
  name: { en: string; bn: string };
  designation: { en: string; bn: string };
  qualifications: Array<{ en: string; bn: string }>;
  image: string | null;
  memberships: Array<{ category: FacultyCategoryId; serial: number }>;
  chamberAddress?: { en: string; bn: string };
  biography?: { en: string; bn: string };
};

export const facultyCategories: FacultyCategory[] = [
  {
    id: "distinguished",
    serial: 1,
    title: { en: "Distinguished Faculty", bn: "সম্মানিত ফ্যাকাল্টি সদস্যবৃন্দ" },
  },
  {
    id: "supreme-court",
    serial: 2,
    title: { en: "Supreme Court Practice Learning", bn: "সুপ্রিম কোর্ট প্র্যাকটিস প্রশিক্ষণ" },
  },
  {
    id: "judge-court",
    serial: 3,
    title: { en: "Judge Court Practice", bn: "জজ কোর্ট প্র্যাকটিস — দেওয়ানি ও ফৌজদারি" },
    subtitle: { en: "Civil & Criminal Court Practice", bn: "দেওয়ানি ও ফৌজদারি আদালত অনুশীলন" },
  },
  {
    id: "legal-drafting",
    serial: 4,
    title: { en: "Legal Drafting & Professional Drafting", bn: "লিগ্যাল ড্রাফটিং ও প্রফেশনাল ড্রাফটিং" },
  },
  {
    id: "advocate-clerk",
    serial: 5,
    title: { en: "Advocate Clerk & Court Practice", bn: "অ্যাডভোকেট ক্লার্ক ও কোর্ট প্র্যাকটিস প্রশিক্ষণ" },
  },
  {
    id: "banking",
    serial: 6,
    title: { en: "Banking & Professional Expertise", bn: "ব্যাংকিং ও পেশাগত দক্ষতা" },
  },
  {
    id: "media",
    serial: 7,
    title: { en: "Media & Communication Training", bn: "মিডিয়া ও কমিউনিকেশন প্রশিক্ষণ" },
  },
  {
    id: "draft-survey",
    serial: 8,
    title: { en: "Draft Writing & Survey Course", bn: "ড্রাফট রাইটিং ও সার্ভে কোর্স" },
  },
];

export const facultyMembers: FacultyMember[] = [
  {
    id: "shipon-kumar-dey",
    name: { en: "Advocate Shipon Kumar Dey", bn: "এডভোকেট শিপন কুমার দে" },
    designation: {
      en: "Advocate, Bangladesh Supreme Court",
      bn: "আইনজীবী, বাংলাদেশ সুপ্রিম কোর্ট",
    },
    qualifications: [],
    image: "/images/Advocate Shipon Kumar De.jpeg",
    memberships: [{ category: "distinguished", serial: 1 }],
  },
  {
    id: "mohammad-alam-khan",
    name: { en: "Advocate Mohammad Alam Khan", bn: "এডভোকেট মোহাম্মদ আলম খান" },
    designation: {
      en: "Advocate, Appellate Division, Bangladesh Supreme Court; Assistant Attorney General for Bangladesh",
      bn: "আইনজীবী, আপিল বিভাগ, বাংলাদেশ সুপ্রিম কোর্ট; অ্যাসিস্ট্যান্ট অ্যাটর্নি জেনারেল ফর বাংলাদেশ",
    },
    qualifications: [],
    image: "/images/Advocate Mohammad Alam Khan.jpeg",
    memberships: [
      { category: "distinguished", serial: 2 },
      { category: "supreme-court", serial: 1 },
    ],
  },
  {
    id: "md-anwar-hossain",
    name: { en: "Barrister Md. Anwar Hossain", bn: "ব্যারিস্টার মো. আনোয়ার হোসেন" },
    designation: {
      en: "Barrister; Advocate, Appellate Division, Bangladesh Supreme Court",
      bn: "ব্যারিস্টার; আইনজীবী, আপিল বিভাগ, বাংলাদেশ সুপ্রিম কোর্ট",
    },
    qualifications: [],
    image: "/images/Barrister Anwar Hossain.jpeg",
    memberships: [
      { category: "distinguished", serial: 3 },
      { category: "supreme-court", serial: 2 },
    ],
  },
  {
    id: "anamul-hoq-shohag",
    name: { en: "Advocate Anamul Hoq Shohag", bn: "Advocate Anamul Hoque Sohag" },
    designation: { en: "Advocate, Supreme Court", bn: "আইনজীবী, সুপ্রিম কোর্ট" },
    qualifications: [],
    image: "/images/Md. Anamul Hoque Sohag.jfif",
    memberships: [{ category: "supreme-court", serial: 3 }],
  },
  {
    id: "advocate-sohel",
    name: { en: "Advocate Sohel", bn: "Advocate Sohel" },
    designation: { en: "Advocate, Supreme Court; Tax Consultant", bn: "আইনজীবী, সুপ্রিম কোর্ট; ট্যাক্স কনসালট্যান্ট" },
    qualifications: [],
    image: "/images/Advocate Rasel Mahmud Sohel.jfif",
    memberships: [{ category: "judge-court", serial: 1 }],
  },
  {
    id: "advocate-lokman",
    name: { en: "Advocate Lokman", bn: "Advocate Lokman" },
    designation: { en: "Advocate, Supreme Court", bn: "আইনজীবী, সুপ্রিম কোর্ট" },
    qualifications: [],
    image: "/images/Lokman Sarwar.jfif",
    memberships: [{ category: "judge-court", serial: 2 }],
  },
  {
    id: "md-hasan",
    name: { en: "Md Hasan", bn: "মো. হাছান" },
    designation: {
      en: "Legal Drafting Trainer; Professional Legal Drafter",
      bn: "লিগ্যাল ড্রাফটিং প্রশিক্ষক; পেশাদার আইনি খসড়াকার",
    },
    qualifications: [],
    image: null,
    memberships: [{ category: "legal-drafting", serial: 1 }],
    chamberAddress: {
      en: "Room No. 101(G), Advocate Building (Ground Floor), Judge Court, Chattogram.",
      bn: "রুম নং–১০১(গ), আইনজীবী ভবন (নীচতলা), জজ কোর্ট, চট্টগ্রাম।",
    },
  },
  {
    id: "md-farid-ahmad",
    name: { en: "Md Farid Ahmad", bn: "Md Farid Ahmad" },
    designation: { en: "Advocate Clerk; Civil Case & Deed Preparation", bn: "আইনজীবী সহকারী; সিভিল মামলা ও দলিল প্রস্তুতি বিভাগ" },
    qualifications: [],
    image: "/images/ফরিদ আহমেদ.jpg",
    memberships: [{ category: "advocate-clerk", serial: 1 }],
  },
  {
    id: "md-aynul",
    name: { en: "Md Aynul", bn: "Md Aynul" },
    designation: { en: "Advocate Clerk", bn: "আইনজীবী সহকারী" },
    qualifications: [],
    image: "/images/MD. Aynul Hoque.jfif",
    memberships: [{ category: "advocate-clerk", serial: 2 }],
  },
  {
    id: "md-tayab",
    name: { en: "Md Tayab", bn: "Md Tayab" },
    designation: { en: "Advocate Clerk", bn: "আইনজীবী সহকারী" },
    qualifications: [],
    image: "/images/Abu Tayeb.jfif",
    memberships: [{ category: "advocate-clerk", serial: 3 }],
  },
  {
    id: "khokan-barua",
    name: { en: "Khokan Barua", bn: "খোকন বড়ুয়া" },
    designation: {
      en: "Senior Official of a Private Commercial Bank",
      bn: "একটি বেসরকারি বাণিজ্যিক ব্যাংকের সিনিয়র কর্মকর্তা",
    },
    qualifications: [
      { en: "BSS (Hons), MSS — CU", bn: "বিএসএস (সম্মান), এমএসএস — সিউ" },
      { en: "EMBA — SU", bn: "ইএমবিএ — এসইউ" },
      { en: "LLB — NU", bn: "এলএলবি — এনইউ" },
    ],
    image: "/images/Khokon Barua.jpeg",
    memberships: [{ category: "banking", serial: 1 }],
  },
  {
    id: "md-ershad-hossain-munna",
    name: { en: "Md Ershad Hossain Munna", bn: "মো. ইরশাদ হোসেন মুন্না" },
    designation: { en: "Media & Communication Trainer", bn: "মিডিয়া ও কমিউনিকেশন প্রশিক্ষক" },
    qualifications: [],
    image: "/images/Arshad Hossain Munna.jfif",
    memberships: [{ category: "media", serial: 1 }],
  },
  {
    id: "md-mohiuddin-munna",
    name: { en: "Md Mohiuddin Munna", bn: "মো. মহিউদ্দিন মুন্না" },
    designation: { en: "Draft Writing & Survey Course Trainer", bn: "ড্রাফট রাইটিং ও সার্ভে কোর্স প্রশিক্ষক" },
    qualifications: [],
    image: null,
    memberships: [{ category: "draft-survey", serial: 1 }],
  },
];
