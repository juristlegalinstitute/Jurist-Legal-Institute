import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  BookOpen,
  BookOpenText,
  FileSearch,
  Files,
  GraduationCap,
  Menu,
  Scale,
  ScrollText,
  SearchCheck,
  ShieldCheck,
  X,
} from "lucide-react";
import { facultyCategories, facultyMembers, type FacultyCategoryId } from "@/lib/faculty";

type Lang = "en" | "bn";

const courses = [
  { no: "01", category: 1, en: "Certificate Course in Paralegal Studies", bn: "সার্টিফিকেট কোর্স ইন প্যারালিগ্যাল স্টাডিজ", place: { en: "Legal Professional Development", bn: "আইন ও আইনি পেশাগত উন্নয়ন" }, note: { en: "Professional foundations for legal support work.", bn: "আইনি সহায়ক কাজের পেশাগত ভিত্তি।" }, image: "/photos/library.jpg" },
  { no: "02", category: 1, en: "Certificate Course in Advocate Clerkship", bn: "সার্টিফিকেট কোর্স ইন অ্যাডভোকেট ক্লার্কশিপ", place: { en: "Chambers practice", bn: "চেম্বার অনুশীলন" }, note: { en: "Filing, diary and the daily machinery of a working chamber.", bn: "ফাইলিং, ডায়েরি ও কর্মরত চেম্বারের দৈনন্দিন কার্যক্রম।" }, image: "/photos/desk.jpg" },
  { no: "03", category: 1, en: "Certificate Course in Court Petition Drafting", bn: "সার্টিফিকেট কোর্স ইন কোর্ট পিটিশন ড্রাফটিং", place: { en: "Drafting practice", bn: "খসড়াকরণ অনুশীলন" }, note: { en: "Practical drafting of court petitions and applications.", bn: "আদালতের পিটিশন ও আবেদনের ব্যবহারিক খসড়াকরণ।" }, image: "/photos/wood.jpg" },
  { no: "04", category: 1, en: "Certificate Course in Legal Drafting", bn: "সার্টিফিকেট কোর্স ইন লিগ্যাল ড্রাফটিং", place: { en: "Legal documents", bn: "আইনি নথিপত্র" }, note: { en: "Clear, structured drafting for professional legal documents.", bn: "পেশাগত আইনি নথিপত্রের স্পষ্ট ও সুসংগঠিত খসড়াকরণ।" }, image: "/photos/pavilion.jpg" },
  { no: "05", category: 5, en: "Certificate Course in Law Chamber Management", bn: "সার্টিফিকেট কোর্স ইন চেম্বার ম্যানেজমেন্ট", place: { en: "Office systems", bn: "অফিস ব্যবস্থা" }, note: { en: "Records, workflow and client handling in a law chamber.", bn: "আইনি চেম্বারে রেকর্ড, কর্মধারা ও ক্লায়েন্ট ব্যবস্থাপনা।" }, image: "/photos/chamber.jpg" },
  { no: "06", category: 5, en: "Certificate Course in Office Management", bn: "সার্টিফিকেট কোর্স ইন অফিস ম্যানেজমেন্ট", place: { en: "Legal administration", bn: "আইনি প্রশাসন" }, note: { en: "Administration, coordination and professional office practice.", bn: "প্রশাসন, সমন্বয় ও পেশাদার অফিস অনুশীলন।" }, image: "/photos/tower.jpg" },
  { no: "07", category: 2, en: "Certificate Course in Civil Law and Civil Litigation Practice for Newly Enrolled Advocates", bn: "নবীন আইনজীবীদের জন্য দেওয়ানি আইন ও দেওয়ানি মামলা পরিচালনা বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Civil litigation", bn: "দেওয়ানি মামলা" }, note: { en: "Civil procedure and practice for newly enrolled advocates.", bn: "নবীন তালিকাভুক্ত আইনজীবীদের জন্য দেওয়ানি কার্যপ্রণালী ও অনুশীলন।" }, image: "/photos/court.jpg" },
  { no: "08", category: 2, en: "Certificate Course in Criminal Law and Criminal Litigation Practice for Newly Enrolled Advocates", bn: "নবীন আইনজীবীদের জন্য ফৌজদারি আইন ও ফৌজদারি মামলা পরিচালনা বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Criminal litigation", bn: "ফৌজদারি মামলা" }, note: { en: "Criminal procedure and practice for newly enrolled advocates.", bn: "নবীন তালিকাভুক্ত আইনজীবীদের জন্য ফৌজদারি কার্যপ্রণালী ও অনুশীলন।" }, image: "/photos/scales.jpg" },
  { no: "09", category: 2, en: "Certificate Course in Deed Registration and Land Surveying for Newly Enrolled Advocates", bn: "নবীন আইনজীবীদের জন্য দলিল নিবন্ধন ও ভূমি জরিপ বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Land practice", bn: "ভূমি অনুশীলন" }, note: { en: "Deed, registration and land surveying foundations.", bn: "দলিল, নিবন্ধন ও ভূমি জরিপের ভিত্তি।" }, image: "/photos/pavilion.jpg" },
  { no: "10", category: 2, en: "Certificate Course in Practical Legal Practice for Newly Enrolled Advocates", bn: "নবীন আইনজীবীদের জন্য প্র্যাকটিক্যাল লিগ্যাল প্র্যাকটিস সার্টিফিকেট কোর্স", place: { en: "Practice readiness", bn: "অনুশীলন প্রস্তুতি" }, note: { en: "Practical skills and professional discipline for early practice.", bn: "আইনি পেশার প্রাথমিক পর্যায়ের ব্যবহারিক দক্ষতা ও পেশাগত শৃঙ্খলা।" }, image: "/photos/desk.jpg" },
  { no: "11", category: 5, en: "Certificate Course in Sub-Registry Office Management and Procedures", bn: "সার্টিফিকেট কোর্স ইন সাব-রেজিস্ট্রি অফিস ম্যানেজমেন্ট অ্যান্ড প্রসিডিউর", place: { en: "Sub-registry", bn: "সাব-রেজিস্ট্রি" }, note: { en: "Office procedures and operational practice.", bn: "অফিস কার্যপ্রণালী ও পরিচালনামূলক অনুশীলন।" }, image: "/photos/desk.jpg" },
  { no: "12", category: 5, en: "Certificate Course in Land Office Management and Procedures", bn: "সার্টিফিকেট কোর্স ইন ল্যান্ড অফিস ম্যানেজমেন্ট অ্যান্ড প্রসিডিউর", place: { en: "Land office", bn: "ভূমি অফিস" }, note: { en: "Land office workflow, records and procedures.", bn: "ভূমি অফিসের কার্যধারা, রেকর্ড ও কার্যপ্রণালী।" }, image: "/photos/tower.jpg" },
  { no: "13", category: 4, en: "Certificate Course in Land Documentation and Legal Procedures", bn: "সার্টিফিকেট কোর্স ইন ল্যান্ড ডকুমেন্টেশন অ্যান্ড লিগ্যাল প্রসিডিউর", place: { en: "Documentation", bn: "নথিকরণ" }, note: { en: "Land records, documentation and legal procedure.", bn: "ভূমি রেকর্ড, নথিকরণ ও আইনি কার্যপ্রণালী।" }, image: "/photos/pavilion.jpg" },
  { no: "14", category: 4, en: "Certificate Course in Land Appeal Tribunal", bn: "ভূমি আপিল ট্রাইব্যুনাল বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Land appeals", bn: "ভূমি আপিল" }, note: { en: "Procedure and preparation in land appeal matters.", bn: "ভূমি আপিল বিষয়ের কার্যপ্রণালী ও প্রস্তুতি।" }, image: "/photos/court.jpg" },
  { no: "15", category: 4, en: "Certificate Course in Land Appeal Tribunal Practice", bn: "ভূমি আপিল ট্রাইব্যুনাল প্র্যাকটিস বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Tribunal practice", bn: "ট্রাইব্যুনাল অনুশীলন" }, note: { en: "Practical work before land appellate tribunals.", bn: "ভূমি আপিল ট্রাইব্যুনালে ব্যবহারিক কার্যক্রম।" }, image: "/photos/scales.jpg" },
  { no: "16", category: 3, en: "Certificate Course in Writ Practice before the Supreme Court", bn: "সুপ্রিম কোর্টে রিট প্র্যাকটিস বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Writ jurisdiction", bn: "রিট অধিক্ষেত্র" }, note: { en: "Writ practice, papers and procedure before the Supreme Court.", bn: "সুপ্রিম কোর্টে রিট অনুশীলন, কাগজপত্র ও কার্যপ্রণালী।" }, image: "/photos/court.jpg" },
  { no: "17", category: 3, en: "Certificate Course in Criminal Practice before the Supreme Court", bn: "সুপ্রিম কোর্টে ফৌজদারি মামলা পরিচালনা বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Criminal appellate work", bn: "ফৌজদারি আপিল" }, note: { en: "Criminal practice and procedure before the Supreme Court.", bn: "সুপ্রিম কোর্টে ফৌজদারি অনুশীলন ও কার্যপ্রণালী।" }, image: "/photos/scales.jpg" },
  { no: "18", category: 3, en: "Certificate Course in Civil Practice before the Supreme Court", bn: "সুপ্রিম কোর্টে দেওয়ানি মামলা পরিচালনা বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Civil appellate work", bn: "দেওয়ানি আপিল" }, note: { en: "Civil practice and procedure before the Supreme Court.", bn: "সুপ্রিম কোর্টে দেওয়ানি অনুশীলন ও কার্যপ্রণালী।" }, image: "/photos/library.jpg" },
  { no: "19", category: 6, en: "Advocate Enrolment Examination Coaching Programme", bn: "অ্যাডভোকেটশিপ এনরোলমেন্ট এক্সামিনেশন কোচিং", place: { en: "Professional examination", bn: "পেশাগত পরীক্ষা" }, note: { en: "Focused preparation for advocate enrolment examinations.", bn: "অ্যাডভোকেট এনরোলমেন্ট পরীক্ষার লক্ষ্যভিত্তিক প্রস্তুতি।" }, image: "/photos/library.jpg" },
  { no: "20", category: 6, en: "Supreme Court Practice Examination Coaching Programme", bn: "সুপ্রিম কোর্ট প্র্যাকটিস এক্সামিনেশন কোচিং", place: { en: "Supreme Court examination", bn: "সুপ্রিম কোর্ট পরীক্ষা" }, note: { en: "Preparation for Supreme Court practice examinations.", bn: "সুপ্রিম কোর্ট প্র্যাকটিস পরীক্ষার প্রস্তুতি।" }, image: "/photos/court.jpg" },
  { no: "21", category: 6, en: "Income Tax Practitioner (ITP) Examination Coaching Programme", bn: "আইটিপি (ইনকাম ট্যাক্স প্র্যাকটিশনার) পরীক্ষার কোচিং", place: { en: "Tax practice", bn: "কর অনুশীলন" }, note: { en: "Preparation for Income Tax Practitioner examinations.", bn: "ইনকাম ট্যাক্স প্র্যাকটিশনার পরীক্ষার প্রস্তুতি।" }, image: "/photos/tower.jpg" },
  { no: "22", category: 6, en: "VAT Consultant Examination Coaching Programme", bn: "ভ্যাট কনসালট্যান্ট পরীক্ষার কোচিং", place: { en: "VAT practice", bn: "ভ্যাট অনুশীলন" }, note: { en: "Preparation for VAT consultant examinations.", bn: "ভ্যাট কনসালট্যান্ট পরীক্ষার প্রস্তুতি।" }, image: "/photos/desk.jpg" },
  { no: "23", category: 7, en: "Certificate Course in UK Taxation", bn: "যুক্তরাজ্যের করব্যবস্থা বিষয়ক সার্টিফিকেট কোর্স", place: { en: "International taxation", bn: "আন্তর্জাতিক করব্যবস্থা" }, note: { en: "Foundational principles of UK taxation.", bn: "যুক্তরাজ্যের করব্যবস্থার ভিত্তিমূলক নীতি।" }, image: "/photos/hero.jpg" },
  { no: "24", category: 7, en: "Certificate Course in USA Taxation", bn: "যুক্তরাষ্ট্রের করব্যবস্থা বিষয়ক সার্টিফিকেট কোর্স", place: { en: "International taxation", bn: "আন্তর্জাতিক করব্যবস্থা" }, note: { en: "Foundational principles of US taxation.", bn: "যুক্তরাষ্ট্রের করব্যবস্থার ভিত্তিমূলক নীতি।" }, image: "/photos/tower.jpg" },
  { no: "25", category: 7, en: "Certificate Course in International Taxation and Tax Compliance", bn: "আন্তর্জাতিক ট্যাক্সেশন ও ট্যাক্স কমপ্লায়েন্স বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Cross-border tax", bn: "আন্তঃসীমান্ত কর" }, note: { en: "International tax principles and compliance practice.", bn: "আন্তর্জাতিক করনীতি ও কমপ্লায়েন্স অনুশীলন।" }, image: "/photos/library.jpg" },
  { no: "26", category: 7, en: "Certificate Course in Labour Law and Management", bn: "শ্রম আইন ও ব্যবস্থাপনা বিষয়ক কোর্স", place: { en: "Labour practice", bn: "শ্রম অনুশীলন" }, note: { en: "Core labour law concepts and workplace management.", bn: "মূল শ্রম আইনি ধারণা ও কর্মস্থল ব্যবস্থাপনা।" }, image: "/photos/chamber.jpg" },
  { no: "27", category: 7, en: "Certificate Course in Labour Law and Human Resource Management", bn: "শ্রম আইন ও মানবসম্পদ ব্যবস্থাপনা বিষয়ক কোর্স", place: { en: "Labour & HR", bn: "শ্রম ও মানবসম্পদ" }, note: { en: "Labour law and people-management responsibilities.", bn: "শ্রম আইন ও মানবসম্পদ ব্যবস্থাপনার দায়িত্ব।" }, image: "/photos/desk.jpg" },
  { no: "28", category: 8, en: "Certificate Course in Political Event Management", bn: "রাজনৈতিক ইভেন্ট ব্যবস্থাপনা বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Public events", bn: "জনসাধারণ ইভেন্ট" }, note: { en: "Organising and coordinating political events.", bn: "রাজনৈতিক ইভেন্টের আয়োজন ও সমন্বয়।" }, image: "/photos/pavilion.jpg" },
  { no: "29", category: 8, en: "Certificate Course in Seminar and Symposium Management", bn: "সেমিনার ও সিম্পোজিয়াম ব্যবস্থাপনা বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Academic events", bn: "একাডেমিক ইভেন্ট" }, note: { en: "Planning, coordination and delivery of seminars and symposiums.", bn: "সেমিনার ও সিম্পোজিয়ামের পরিকল্পনা, সমন্বয় ও পরিচালনা।" }, image: "/photos/library.jpg" },
  { no: "30", category: 9, en: "Certificate Course in Documentation and Court Procedure Practice for Bank Legal Officers and Bank Officers", bn: "ব্যাংকের আইন কর্মকর্তা ও ব্যাংক কর্মকর্তাদের জন্য ডকুমেন্টেশন ও আদালতের কার্যক্রম পরিচালনা বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Banking legal practice", bn: "ব্যাংকিং আইনি অনুশীলন" }, note: { en: "Documentation and court procedure for banking professionals.", bn: "ব্যাংকিং পেশাজীবীদের জন্য নথিকরণ ও আদালত কার্যপ্রণালী।" }, image: "/photos/tower.jpg" },
  { no: "31", category: 9, en: "Certificate Course in Banking Legal Practice and Procedures for Law Officers", bn: "ব্যাংকিং লিগ্যাল প্র্যাকটিস ও প্রসিডিউর বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Bank law officers", bn: "ব্যাংক আইন কর্মকর্তা" }, note: { en: "Legal practice and procedure for bank law officers.", bn: "ব্যাংক আইন কর্মকর্তাদের জন্য আইনি অনুশীলন ও কার্যপ্রণালী।" }, image: "/photos/hero.jpg" },
  { no: "32", category: 9, en: "Bank Law Officer Job Preparation Course", bn: "ব্যাংক ল অফিসার পদে চাকরির প্রস্তুতিমূলক কোর্স", place: { en: "Career preparation", bn: "ক্যারিয়ার প্রস্তুতি" }, note: { en: "Preparation for Bank Law Officer recruitment.", bn: "ব্যাংক ল অফিসার নিয়োগের প্রস্তুতি।" }, image: "/photos/desk.jpg" },
  { no: "33", category: 9, en: "Certificate Course in Practice and Procedures under the Artha Rin Adalat Ain, NI Act and Corporate Legal Practice", bn: "অর্থঋণ আদালত আইন, নেগোশিয়েবল ইনস্ট্রুমেন্টস অ্যাক্ট (NI Act) ও করপোরেট লিগ্যাল প্র্যাকটিসের কার্যপদ্ধতি বিষয়ক কোর্স", place: { en: "Banking & corporate", bn: "ব্যাংকিং ও করপোরেট" }, note: { en: "Artha Rin Adalat, NI Act and corporate legal procedure.", bn: "অর্থঋণ আদালত, NI Act ও করপোরেট আইনি কার্যপ্রণালী।" }, image: "/photos/court.jpg" },
  { no: "34", category: 9, en: "Certificate Course in Legal Practice for Businesspersons and Non-Legal Professionals", bn: "ব্যবসায়ী ও অ-আইন পেশাজীবীদের জন্য লিগ্যাল প্র্যাকটিস বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Commercial literacy", bn: "বাণিজ্যিক আইনি সচেতনতা" }, note: { en: "Essential legal practice for business and non-law professionals.", bn: "ব্যবসা ও অ-আইন পেশাজীবীদের জন্য প্রয়োজনীয় আইনি অনুশীলন।" }, image: "/photos/tower.jpg" },
  { no: "35", category: 9, en: "Certificate Course in Legal Documentation for Newly Enrolled Advocates", bn: "নবীন তালিকাভুক্ত আইনজীবীদের জন্য আইনি ডকুমেন্টেশন বিষয়ক সার্টিফিকেট কোর্স", place: { en: "Documentation practice", bn: "নথিকরণ অনুশীলন" }, note: { en: "Practical legal documentation for newly enrolled advocates.", bn: "নবীন তালিকাভুক্ত আইনজীবীদের জন্য ব্যবহারিক আইনি নথিকরণ।" }, image: "/photos/pavilion.jpg" },
] as const;

const copy = {
  en: {
    nav: [
      { href: "#studio", label: "The institute" },
      { href: "#standard", label: "Standard" },
      { href: "#pathways", label: "Pathways" },
      { href: "#faculty", label: "Faculty" },
      { href: "#contact", label: "Contact" },
    ],
    enquire: "Enquire",
    eyebrow: "Develop the knowledge, confidence and professional judgment to navigate the evolving world of law.",
    h1a: "Master the law.",
    h1b: "Shape the future.",
    h1c: "",
    cta1: "Our pathways",
    cta2: "Know the institute",
    scroll: "Scroll",
    studioKicker: "Jurist Legal Institute",
    studioLead: "a training house",
    studioDim: "focused on craft, conduct,",
    studioGold: "and the first years of practice",
    studioBody:
      "The early career is not a waiting room. It is where filing, drafting, court manners and professional judgement are actually learned.",
    studioAside: "The future of a chamber is not the letterhead. It is the people who can do the work.",
    reviews: "Pathways",
    approach: "Our approach",
    featureKicker: "Professional learning catalogue",
    over: "Explore",
    number: "35",
    word: "Course titles",
    word2: "listed.",
    featureLine: "Choose the training that treats the first years as the work.",
    schedule: "Enquire now",
    know: "The standard",
    records: [
      { k: "Chambers first", t: "Filing, diary, client intake", d: "The work a clerk and a junior actually do before anyone stands up in court." },
      { k: "Court ready", t: "Drafting & procedure", d: "Petitions, applications and the codes — taught as tools, not as slogans." },
      { k: "Two languages", t: "English & Bangla", d: "Instruction that follows how chambers and courts in Bangladesh actually speak." },
    ],
    contactKicker: "A conversation",
    contactTitle: "Write to the institute.",
    contactBody: "For a pathway, a chamber placement question, or counsel. Nothing you type is stored here — it opens in your own email.",
    name: "Name",
    email: "Email",
    pathway: "Pathway",
    message: "Message",
    send: "Prepare email",
    phone: "Phone",
    education: "Educational background",
    consent: "I agree to share these details with the institute to answer my enquiry.",
    mailNote: "ad.parvez.cht@gmail.com",
    foot: "Jurist Legal Institute · Chattogram",
  },
  bn: {
    nav: [
      { href: "#studio", label: "প্রতিষ্ঠান" },
      { href: "#standard", label: "মান" },
      { href: "#pathways", label: "পাঠ্যক্রম" },
      { href: "#faculty", label: "শিক্ষকমণ্ডলী" },
      { href: "#contact", label: "যোগাযোগ" },
    ],
    enquire: "জিজ্ঞাসা",
    eyebrow: "আইনের জ্ঞান, পেশাগত দক্ষতা এবং বাস্তব অভিজ্ঞতার সমন্বয়ে গড়ে তুলুন আপনার আইনজীবন।",
    h1a: "আইনকে জানুন।",
    h1b: "ভবিষ্যৎ নির্মাণ করুন।",
    h1c: "",
    cta1: "পাঠ্যক্রম",
    cta2: "ইনস্টিটিউট জানুন",
    scroll: "স্ক্রল",
    studioKicker: "জুরিস্ট লিগ্যাল ইনস্টিটিউট",
    studioLead: "একটি প্রশিক্ষণ ঘর",
    studioDim: "দক্ষতা ও আচরণে নিবেদিত,",
    studioGold: "এবং পেশার প্রথম বছরগুলোতে",
    studioBody:
      "প্রাথমিক ক্যারিয়ার অপেক্ষার ঘর নয়। ফাইলিং, খসড়া, আদালতের শিষ্টাচার ও পেশাগত বিচার এখানেই শেখা হয়।",
    studioAside: "একটি চেম্বারের ভবিষ্যৎ লেটারহেড নয়। যারা কাজ করতে পারে, তারাই।",
    reviews: "পাঠ্যক্রম",
    approach: "আমাদের পদ্ধতি",
    featureKicker: "পেশাগত শিক্ষার কোর্স তালিকা",
    over: "দেখুন",
    number: "৩৫",
    word: "কোর্সের নাম",
    word2: "তালিকাভুক্ত।",
    featureLine: "প্রথম বছরগুলোকেই আসল কাজ হিসেবে নেয়, এমন প্রশিক্ষণ বেছে নিন।",
    schedule: "এখনই জিজ্ঞাসা",
    know: "মানটি",
    records: [
      { k: "চেম্বার আগে", t: "ফাইলিং, ডায়েরি, ক্লায়েন্ট", d: "আদালতে দাঁড়ানোর আগে একজন ক্লার্ক ও জুনিয়র যা করে।" },
      { k: "আদালত প্রস্তুত", t: "খসড়া ও পদ্ধতি", d: "পিটিশন, আবেদন ও কোড — স্লোগান নয়, হাতিয়ার হিসেবে।" },
      { k: "দুই ভাষা", t: "ইংরেজি ও বাংলা", d: "বাংলাদেশের চেম্বার ও আদালত যে ভাষায় কথা বলে।" },
    ],
    contactKicker: "একটি কথোপকথন",
    contactTitle: "ইনস্টিটিউটকে লিখুন।",
    contactBody: "পাঠ্যক্রম, চেম্বার বা পরামর্শের জন্য। এখানে কিছু সংরক্ষিত হয় না — বার্তা আপনার নিজের ইমেইলে খোলে।",
    name: "নাম",
    email: "ইমেইল",
    pathway: "পাঠ্যক্রম",
    message: "বার্তা",
    send: "ইমেইল প্রস্তুত",
    phone: "ফোন",
    education: "শিক্ষাগত যোগ্যতা",
    consent: "আমার জিজ্ঞাসার উত্তর পেতে এই তথ্য প্রতিষ্ঠানকে দিতে সম্মত।",
    mailNote: "ad.parvez.cht@gmail.com",
    foot: "জুরিস্ট লিগ্যাল ইনস্টিটিউট · চট্টগ্রাম",
  },
} as const;

const courseCategories = {
  en: [
    "All courses",
    "Legal Professional Development",
    "Advocacy & Litigation Practice",
    "Supreme Court Practice",
    "Land Law & Registration Practice",
    "Legal Administration & Office Management",
    "Professional Examination Preparation",
    "International Taxation & Labour Law",
    "Political & Event Management",
    "Banking, Corporate & Commercial Legal Studies",
  ],
  bn: [
    "সব কোর্স",
    "আইন ও আইনি পেশাগত উন্নয়ন",
    "আইনজীবী পেশা ও মামলা পরিচালনা",
    "সুপ্রিম কোর্ট প্র্যাকটিস",
    "ভূমি আইন ও নিবন্ধন প্র্যাকটিস",
    "আইনি প্রশাসন ও অফিস ব্যবস্থাপনা",
    "পেশাগত পরীক্ষা প্রস্তুতি",
    "আন্তর্জাতিক কর ও শ্রম আইন",
    "রাজনৈতিক ও ইভেন্ট ব্যবস্থাপনা",
    "ব্যাংকিং, করপোরেট ও বাণিজ্যিক আইন",
  ],
} as const;

const instituteSections = {
  en: {
    services: {
      kicker: "One institute, connected disciplines",
      title: "Education, services & research",
      intro: "Explore the Institute's work across legal services, professional learning and legal knowledge.",
      cards: [
        {
          title: "Legal services",
          description: "Legal consultancy and professional services across civil, criminal, family, property and commercial matters.",
          detail: "Regulated legal services are provided only by qualified and authorised legal professionals. Outcomes are never guaranteed.",
          action: "Contact the Institute",
          href: "#contact",
          icon: Scale,
        },
        {
          title: "Professional academy",
          description: "Practice-focused learning in drafting, procedure, legal research and case analysis.",
          detail: "Programme dates and accreditation information are not published here. Contact the Institute for current details.",
          action: "Explore courses",
          href: "#pathways",
          icon: GraduationCap,
        },
        {
          title: "Research & knowledge",
          description: "Legal articles, research papers, legislative updates and publications as they become available.",
          detail: "Publication categories are listed below; no articles or papers are currently published on this site.",
          action: "Browse resources",
          href: "#resources",
          icon: BookOpenText,
        },
      ],
    },
    principles: {
      kicker: "Our principles",
      title: "Grounded in knowledge. Guided by integrity.",
      intro: "Careful learning, responsible practice and shared legal knowledge shape the Institute's approach.",
      cards: [
        { title: "Professional learning", description: "Practical legal education for students and legal professionals.", icon: GraduationCap },
        { title: "Research & analysis", description: "Developing legal reasoning and a careful approach to sources.", icon: SearchCheck },
        { title: "Responsible practice", description: "Clear, ethical communication about legal services and outcomes.", icon: ShieldCheck },
        { title: "Shared knowledge", description: "Legal knowledge made accessible through education and research.", icon: BookOpen },
      ],
    },
    resources: {
      kicker: "Research & knowledge",
      title: "Resources for legal thinking",
      intro: "Browse the Institute's publication categories. Items will be listed here as they become available.",
      note: "Categories only; there are currently no articles or papers published on this site.",
      items: [
        { title: "Legal articles", icon: BookOpenText },
        { title: "Case analysis", icon: Files },
        { title: "Research papers", icon: FileSearch },
        { title: "Legislative updates", icon: ScrollText },
        { title: "Publications", icon: BookOpen },
      ],
    },
    faculty: {
      kicker: "Faculty profile",
      heading: "The people behind the practice",
      role: "Founder & Principal",
      biography: "Founder and Principal of Jurist Legal Institute, leading its legal services, academy and research.",
      education: "LL.B. (Honours), LL.M., University of Chittagong",
      credentials: [
        "Advocate, Supreme Court of Bangladesh",
        "Advocate, Judge Court, Chattogram",
        "Advocate, Judge Court, Rangamati",
        "Tax Bar Association, Chattogram",
      ],
    },
  },
  bn: {
    services: {
      kicker: "এক প্রতিষ্ঠান, সংযুক্ত শাখাসমূহ",
      title: "শিক্ষা, সেবা ও গবেষণা",
      intro: "আইনি সেবা, পেশাগত শিক্ষা এবং আইনি জ্ঞান—জুরিস্ট লিগ্যাল ইনস্টিটিউটের কার্যক্রম দেখুন।",
      cards: [
        {
          title: "আইনি সেবা",
          description: "দেওয়ানি, ফৌজদারি, পারিবারিক, সম্পত্তি ও বাণিজ্যিক বিষয়সহ আইনি পরামর্শ এবং পেশাগত সেবা।",
          detail: "নিয়ন্ত্রিত আইনি সেবা কেবল যোগ্য ও অনুমোদিত আইনি পেশাজীবীদের মাধ্যমে প্রদান করা হয়। কোনো ফলাফল নিশ্চিত নয়।",
          action: "ইনস্টিটিউটে যোগাযোগ",
          href: "#contact",
          icon: Scale,
        },
        {
          title: "পেশাগত একাডেমি",
          description: "আইনি খসড়া, কার্যপ্রণালী, আইনি গবেষণা এবং মামলা বিশ্লেষণভিত্তিক শিক্ষা।",
          detail: "প্রোগ্রামের তারিখ ও স্বীকৃতির তথ্য এখানে প্রকাশিত হয়নি। বর্তমান তথ্যের জন্য ইনস্টিটিউটে যোগাযোগ করুন।",
          action: "কোর্স দেখুন",
          href: "#pathways",
          icon: GraduationCap,
        },
        {
          title: "গবেষণা ও জ্ঞান",
          description: "আইনি প্রবন্ধ, গবেষণাপত্র, আইনসংক্রান্ত আপডেট ও প্রকাশনা পাওয়া গেলে এখানে যুক্ত হবে।",
          detail: "নিচে প্রকাশনার বিভাগগুলো দেওয়া আছে; এই সাইটে বর্তমানে কোনো প্রবন্ধ বা গবেষণাপত্র প্রকাশিত নেই।",
          action: "রিসোর্স দেখুন",
          href: "#resources",
          icon: BookOpenText,
        },
      ],
    },
    principles: {
      kicker: "আমাদের দৃষ্টিভঙ্গি",
      title: "জ্ঞানভিত্তিক। সততার দ্বারা পরিচালিত।",
      intro: "মনোযোগী শিক্ষা, দায়িত্বশীল অনুশীলন এবং আইনি জ্ঞানের ভাগাভাগি ইনস্টিটিউটের দৃষ্টিভঙ্গিকে গড়ে তোলে।",
      cards: [
        { title: "পেশাগত শিক্ষা", description: "শিক্ষার্থী ও আইনি পেশাজীবীদের জন্য ব্যবহারিক আইনি শিক্ষা।", icon: GraduationCap },
        { title: "গবেষণা ও বিশ্লেষণ", description: "আইনি যুক্তি এবং উৎস ব্যবহারে সতর্ক দৃষ্টিভঙ্গির বিকাশ।", icon: SearchCheck },
        { title: "দায়িত্বশীল অনুশীলন", description: "আইনি সেবা ও ফলাফল সম্পর্কে স্পষ্ট এবং নৈতিক যোগাযোগ।", icon: ShieldCheck },
        { title: "জ্ঞান ভাগাভাগি", description: "শিক্ষা ও গবেষণার মাধ্যমে আইনি জ্ঞান সহজলভ্য করা।", icon: BookOpen },
      ],
    },
    resources: {
      kicker: "গবেষণা ও জ্ঞান",
      title: "আইনি চিন্তার জন্য রিসোর্স",
      intro: "ইনস্টিটিউটের প্রকাশনা বিভাগসমূহ দেখুন। প্রকাশনা পাওয়া গেলে এখানে তালিকাভুক্ত হবে।",
      note: "এগুলো কেবল বিভাগ; এই সাইটে বর্তমানে কোনো প্রবন্ধ বা গবেষণাপত্র প্রকাশিত নেই।",
      items: [
        { title: "আইনি প্রবন্ধ", icon: BookOpenText },
        { title: "মামলা বিশ্লেষণ", icon: Files },
        { title: "গবেষণাপত্র", icon: FileSearch },
        { title: "আইনসংক্রান্ত আপডেট", icon: ScrollText },
        { title: "প্রকাশনা", icon: BookOpen },
      ],
    },
    faculty: {
      kicker: "শিক্ষক পরিচিতি",
      heading: "পেশাগত অনুশীলনের নেপথ্যের মানুষ",
      role: "প্রতিষ্ঠাতা ও অধ্যক্ষ",
      biography: "জুরিস্ট লিগ্যাল ইনস্টিটিউটের প্রতিষ্ঠাতা ও অধ্যক্ষ; এর আইনি সেবা, একাডেমি এবং গবেষণার নেতৃত্বে রয়েছেন।",
      education: "এলএল.বি. (সম্মান), এলএল.এম., চট্টগ্রাম বিশ্ববিদ্যালয়",
      credentials: [
        "আইনজীবী, বাংলাদেশ সুপ্রিম কোর্ট",
        "আইনজীবী, জেলা আদালত, চট্টগ্রাম",
        "আইনজীবী, জেলা আদালত, রাঙামাটি",
        "ট্যাক্স বার অ্যাসোসিয়েশন, চট্টগ্রাম",
      ],
    },
  },
} as const;

export function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [open, setOpen] = useState(false);
  const [facultyCategory, setFacultyCategory] = useState<"all" | FacultyCategoryId>("all");
  const [selectedFacultyId, setSelectedFacultyId] = useState<string | null>(null);
  const [courseQuery, setCourseQuery] = useState("");
  const [courseCategory, setCourseCategory] = useState<number | "all">("all");
  const [selectedCourse, setSelectedCourse] = useState<string>(courses[0].en);
  const t = copy[lang];
  const sections = instituteSections[lang];

  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "bn") setLang("bn");
    } catch {
      // Local storage is optional; the page defaults to English.
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    if (!selectedFacultyId) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedFacultyId(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [selectedFacultyId]);
  function choose(next: Lang) {
    setLang(next);
    try {
      localStorage.setItem("lang", next);
    } catch {
      // Language switching still works for the current session.
    }
  }
  const visibleCourses = useMemo(() => {
    const query = courseQuery.toLocaleLowerCase(lang);
    return courses.filter((item) => {
      const matchesCategory = courseCategory === "all" || item.category === courseCategory;
      const englishTitle = item.en.toLocaleLowerCase("en");
      const banglaTitle = item.bn.toLocaleLowerCase("bn");
      return matchesCategory && (!query || englishTitle.includes(query) || banglaTitle.includes(query));
    });
  }, [courseCategory, courseQuery, lang]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(data.get("pathway") || "Enquiry"));
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nEducation: ${data.get("education")}\nPathway: ${data.get("pathway")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:ad.parvez.cht@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <div className="min-h-screen bg-ink text-paper">
      <header className="fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 md:px-8">
          <a href="#top" className="leading-none">
            <span className="wordmark block text-2xl uppercase">Jurist</span>
            <span className="mt-1 block text-[10px] tracking-[0.28em] text-mist uppercase">
              {lang === "en" ? "Legal Institute" : "লিগ্যাল ইনস্টিটিউট"}
            </span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {t.nav.map((item) => (
              <a key={item.href} href={item.href} className="text-[11px] tracking-[0.22em] text-paper/80 uppercase hover:text-gold-2">
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="border border-line-strong px-4 py-2 text-[11px] tracking-[0.22em] uppercase hover:border-gold hover:text-gold-2"
            >
              {t.enquire}
            </a>
            <a
              href="/JULI-Institute-Profile.html"
              download
              className="px-2 text-[11px] tracking-[0.18em] text-mist uppercase hover:text-gold-2"
            >
              {lang === "en" ? "Profile" : "প্রোফাইল"}
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <div className="flex border border-line text-[11px] tracking-[0.16em]">
              <button
                type="button"
                onClick={() => choose("en")}
                className={`px-3 py-2 ${lang === "en" ? "bg-paper text-ink" : "text-mist"}`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => choose("bn")}
                className={`px-3 py-2 ${lang === "bn" ? "bg-paper text-ink" : "text-mist"}`}
              >
                বাংলা
              </button>
            </div>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center border border-line md:hidden"
              aria-label="Menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 bg-ink/95 p-6 md:hidden">
          <div className="flex justify-end">
            <button type="button" className="grid h-11 w-11 place-items-center border border-line" onClick={() => setOpen(false)} aria-label="Close">
              <X size={18} />
            </button>
          </div>
          <div className="mt-10 flex flex-col gap-6 font-display text-4xl">
            {t.nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="text-gold">
              {t.enquire}
            </a>
            <a href="/JULI-Institute-Profile.html" download onClick={() => setOpen(false)} className="text-2xl text-mist">
              {lang === "en" ? "Download profile" : "প্রোফাইল ডাউনলোড"}
            </a>
          </div>
        </div>
      )}

      <section id="top" className="relative min-h-[100svh] overflow-hidden">
        <img src="/photos/chamber.jpg" alt="" className="absolute inset-0 h-full w-full object-cover brightness-50 saturate-75" />
        <div className="hero-wash absolute inset-0" />
        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pt-28 pb-16 md:px-8 md:pb-20">
          <p className="order-1 mt-6 max-w-md text-base leading-relaxed text-mist">{t.eyebrow}</p>
          <h1 className="font-display max-w-4xl text-[13vw] leading-[0.98] font-medium md:text-8xl">
            {t.h1a}
            <span className="block text-gold">{t.h1b}</span>
          </h1>
          <div className="order-2 mt-8 flex flex-wrap gap-3">
            <a href="#pathways" className="bg-gold px-5 py-3 text-[11px] tracking-[0.22em] text-ink uppercase">
              {t.cta1}
            </a>
            <a href="#studio" className="border border-line-strong px-5 py-3 text-[11px] tracking-[0.22em] uppercase hover:border-gold">
              {t.cta2}
            </a>
          </div>
        </div>
        <p className="scroll-rail absolute right-5 bottom-16 hidden text-[10px] text-mist md:block">{t.scroll}</p>
      </section>

      <section id="studio" className="bg-ink px-3 py-8 md:px-6 md:py-12">
        <div className="mx-auto max-w-[1400px] rounded-[28px] bg-panel px-5 py-10 md:px-12 md:py-14">
          <p className="font-display mx-auto max-w-3xl text-center text-3xl leading-tight md:text-5xl">
            <span>{t.studioKicker}</span>
            <span className="text-mist"> — {t.studioLead} </span>
            <span className="text-mute">{t.studioDim}</span>{" "}
            <span className="text-gold-2">{t.studioGold}</span>
          </p>
          <p className="mx-auto mt-4 max-w-md text-center text-xs tracking-wide text-mute">{t.studioBody}</p>

          <div className="mt-12 grid items-center gap-8 md:grid-cols-[140px_minmax(0,1fr)_280px]">
            <figure className="mx-auto w-28 md:mx-0">
              <img src="/photos/desk.jpg" alt="" className="aspect-square w-full rounded-2xl object-cover" />
              <figcaption className="mt-3 text-center text-[10px] tracking-[0.16em] text-mute uppercase md:text-left">
                Jurist
                <br />
                Chamber desk
              </figcaption>
            </figure>
            <img src="/photos/pavilion.jpg" alt="" loading="lazy" className="arch mx-auto aspect-[4/5] w-full max-w-md object-cover" />
            <div>
              <p className="font-display text-2xl leading-snug md:text-3xl">{t.studioAside}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <a href="#pathways" className="rounded-full bg-paper px-4 py-2 text-xs text-ink">
                  {t.reviews}
                </a>
                <a href="#standard" className="rounded-full border border-line-strong px-4 py-2 text-xs">
                  {t.approach}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-paper px-5 py-16 text-ink md:px-8 md:py-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] tracking-[0.24em] text-gold uppercase">{sections.services.kicker}</p>
              <h2 className="font-display mt-3 text-4xl md:text-6xl">{sections.services.title}</h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-ink/65">{sections.services.intro}</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {sections.services.cards.map((card, index) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="flex min-h-72 flex-col border border-ink/10 bg-white p-6 md:p-7">
                  <p className="text-[10px] tracking-[0.22em] text-gold uppercase">{String(index + 1).padStart(2, "0")} / JULI</p>
                  <Icon className="mt-7 text-gold" size={22} strokeWidth={1.7} aria-hidden="true" />
                  <h3 className="font-display mt-4 text-3xl">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{card.description}</p>
                  <details className="mt-4 text-sm">
                    <summary className="cursor-pointer font-semibold">{lang === "en" ? "More details" : "বিস্তারিত দেখুন"}</summary>
                    <p className="mt-3 leading-relaxed text-ink/65">{card.detail}</p>
                  </details>
                  <a href={card.href} className="mt-auto inline-flex min-h-11 items-end gap-2 pt-5 text-sm font-semibold">
                    {card.action}<ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="standard" className="girih relative overflow-hidden bg-navy px-5 py-24 md:px-8 md:py-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(40,70,140,0.35),transparent_62%)]" />
        <div className="relative mx-auto max-w-[1400px]">
          <p className="text-center text-[11px] tracking-[0.32em] text-gold-2 uppercase">{t.featureKicker}</p>
          <div className="relative mt-6 text-center">
            <p className="font-display text-paper/35 text-6xl italic md:text-8xl">{t.over}</p>
            <p className="font-display -mt-4 text-[22vw] leading-none text-signal md:-mt-8 md:text-[11rem]">{t.number}</p>
            <p className="font-display -mt-6 text-5xl text-paper md:-mt-16 md:text-8xl">{t.word}</p>
            <p className="font-display text-paper/80 -mt-1 text-4xl italic md:text-7xl">{t.word2}</p>
          </div>
          <div className="feature-rule mx-auto my-8 max-w-xl" />
          <p className="mx-auto max-w-lg text-center text-lg text-paper/90">{t.featureLine}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#contact" className="bg-paper px-5 py-3 text-[11px] tracking-[0.18em] text-ink uppercase">
              {t.schedule}
            </a>
            <a href="#pathways" className="border border-line-strong px-5 py-3 text-[11px] tracking-[0.18em] uppercase">
              {t.know}
            </a>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {t.records.map((card) => (
              <article key={card.k} className="border border-line bg-ink/40 p-6 backdrop-blur-md">
                <p className="text-[10px] tracking-[0.22em] text-gold uppercase">{card.k}</p>
                <h3 className="font-display mt-3 text-3xl">{card.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{card.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="principles" className="bg-ink-2 px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-[11px] tracking-[0.24em] text-gold uppercase">{sections.principles.kicker}</p>
            <h2 className="font-display mt-3 max-w-xl text-4xl leading-tight md:text-6xl">{sections.principles.title}</h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-mist">{sections.principles.intro}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {sections.principles.cards.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="min-h-40 border border-line bg-panel p-5 md:p-6">
                  <Icon className="text-gold" size={21} strokeWidth={1.7} aria-hidden="true" />
                  <h3 className="font-display mt-4 text-2xl">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{card.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="pathways" className="bg-paper px-5 py-16 text-ink md:px-8 md:py-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] tracking-[0.24em] text-gold uppercase">
                {lang === "en" ? "Certificate courses & professional training" : "সার্টিফিকেট কোর্স ও পেশাগত প্রশিক্ষণ"}
              </p>
              <h2 className="font-display mt-3 text-5xl md:text-6xl">
                {lang === "en" ? "Course catalogue" : "কোর্স তালিকা"}
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-ink/65">
              {lang === "en"
                ? "Browse all programmes by subject. Contact the Institute for current availability and programme details."
                : "বিষয় অনুযায়ী সব প্রোগ্রাম দেখুন। বর্তমান ভর্তি ও প্রোগ্রামের বিস্তারিত জানতে ইনস্টিটিউটে যোগাযোগ করুন।"}
            </p>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-[minmax(0,1fr)_300px]">
            <label className="grid gap-2 text-xs font-semibold">
              <span>{lang === "en" ? "Search courses" : "কোর্স খুঁজুন"}</span>
              <input
                type="search"
                value={courseQuery}
                onChange={(event) => setCourseQuery(event.target.value)}
                placeholder={lang === "en" ? "Search in English or Bangla" : "বাংলা বা ইংরেজিতে খুঁজুন"}
                className="min-h-12 rounded-lg border border-ink/15 bg-white px-4 text-sm font-normal outline-none placeholder:text-ink/40 focus:border-gold"
              />
            </label>
            <label className="grid gap-2 text-xs font-semibold">
              <span>{lang === "en" ? "Course category" : "কোর্সের বিভাগ"}</span>
              <select
                value={courseCategory}
                onChange={(event) => setCourseCategory(event.target.value === "all" ? "all" : Number(event.target.value))}
                className="min-h-12 w-full min-w-0 rounded-lg border border-ink/15 bg-white px-4 text-sm font-normal outline-none focus:border-gold"
              >
                {courseCategories[lang].map((category, index) => (
                  <option key={category} value={index === 0 ? "all" : index}>{category}</option>
                ))}
              </select>
            </label>
          </div>

          <p className="mt-5 text-xs text-ink/55" aria-live="polite">
            {lang === "en" ? `${visibleCourses.length} courses` : `${visibleCourses.length}টি কোর্স`}
          </p>
          {visibleCourses.length > 0 ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleCourses.map((item) => (
                <article key={item.no} className="flex min-h-56 flex-col border border-ink/10 bg-white p-6 transition-colors hover:border-gold/60">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-2xl text-gold">{item.no}</span>
                    <span className="text-right text-[10px] leading-relaxed text-ink/55">
                      {courseCategories[lang][item.category]}
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-2xl leading-snug">
                    {lang === "en" ? item.en : item.bn}
                  </h3>
                  <a
                    href="#contact"
                    onClick={() => setSelectedCourse(item.en)}
                    className="mt-auto inline-flex min-h-11 items-end gap-2 pt-5 text-sm font-semibold text-ink hover:text-gold"
                  >
                    {lang === "en" ? "Enquire about this course" : "এই কোর্স সম্পর্কে জানতে চান"}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-4 border border-ink/10 bg-white p-6 text-sm text-ink/65">
              {lang === "en" ? "No courses match your search." : "আপনার অনুসন্ধানের সঙ্গে মেলে এমন কোনো কোর্স নেই।"}
            </p>
          )}
        </div>
      </section>

      <section id="faculty" className="girih relative overflow-hidden bg-navy px-5 py-16 text-paper md:px-8 md:py-24">
        <div className="relative mx-auto max-w-[1400px]">
          <div className="mb-10 text-center">
            <p className="text-[11px] tracking-[0.24em] text-gold-2 uppercase">
              {lang === "en" ? "Faculty & Professional Trainers" : "ফ্যাকাল্টি ও পেশাগত প্রশিক্ষক"}
            </p>
            <h2 className="font-display mt-3 text-4xl md:text-6xl">
              {lang === "en" ? "Distinguished minds in legal education" : "আইনি শিক্ষায় সম্মানিত শিক্ষকবৃন্দ"}
            </h2>
          </div>

          <article className="founder-profile" aria-label={lang === "en" ? "Founder and Principal" : "প্রতিষ্ঠাতা ও অধ্যক্ষ"}>
            <div className="founder-profile-photo">
              <img
                src="/images/advocate-parvez-talukdar.jpg"
                alt={lang === "en" ? "M. A. K. Parvez Talukdar, Founder and Principal" : "এম. এ. কে. পারভেজ তালুকদার, প্রতিষ্ঠাতা ও অধ্যক্ষ"}
              />
            </div>
            <div className="founder-profile-copy">
              <p className="founder-profile-kicker">{lang === "en" ? "Founder · Principal" : "প্রতিষ্ঠাতা · অধ্যক্ষ"}</p>
              <h3>M. A. K. Parvez Talukdar</h3>
              <p className="founder-profile-bn">এম. এ. কে. পারভেজ তালুকদার</p>
              <p className="founder-profile-role">
                {lang === "en"
                  ? "Founder & Principal, Jurist Legal Institute"
                  : "প্রতিষ্ঠাতা ও অধ্যক্ষ, জুরিস্ট লিগ্যাল ইনস্টিটিউট"}
              </p>
              <div className="founder-profile-details">
                <span>{lang === "en" ? "LL.B. (Honours), LL.M." : "এলএল.বি. (সম্মান), এলএল.এম."}</span>
                <span>{lang === "en" ? "University of Chittagong" : "চট্টগ্রাম বিশ্ববিদ্যালয়"}</span>
                <span>{lang === "en" ? "Advocate, Bangladesh Supreme Court" : "আইনজীবী, বাংলাদেশ সুপ্রিম কোর্ট"}</span>
              </div>
            </div>
          </article>

          <nav className="faculty-nav" aria-label={lang === "en" ? "Faculty categories" : "ফ্যাকাল্টি বিভাগ"}>
            <button type="button" className={facultyCategory === "all" ? "is-active" : ""} aria-pressed={facultyCategory === "all"} onClick={() => setFacultyCategory("all")}>
              {lang === "en" ? "All Faculty" : "সব ফ্যাকাল্টি"}
            </button>
            {[
              ["distinguished", "Distinguished Faculty"],
              ["supreme-court", "Supreme Court Practice"],
              ["banking", "Banking & Professional Expertise"],
              ["judge-court", "Judge Court Practice"],
              ["legal-drafting", "Legal Drafting"],
              ["advocate-clerk", "Advocate Clerk Training"],
              ["media", "Media & Communication"],
              ["draft-survey", "Draft Writing & Survey"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={facultyCategory === id ? "is-active" : ""}
                aria-pressed={facultyCategory === id}
                onClick={() => setFacultyCategory(id as FacultyCategoryId)}
              >
                {lang === "en" ? label : ({
                  distinguished: "সম্মানিত ফ্যাকাল্টি",
                  "supreme-court": "সুপ্রিম কোর্ট প্র্যাকটিস",
                  "judge-court": "জজ কোর্ট প্র্যাকটিস",
                  "legal-drafting": "লিগ্যাল ড্রাফটিং",
                  "advocate-clerk": "অ্যাডভোকেট ক্লার্ক",
                  banking: "ব্যাংকিং ও পেশাগত দক্ষতা",
                  media: "মিডিয়া ও কমিউনিকেশন",
                  "draft-survey": "ড্রাফট রাইটিং ও সার্ভে",
                } as Record<string, string>)[id]}
              </button>
            ))}
          </nav>

          {facultyCategories
            .filter((category) => facultyCategory === "all" || facultyCategory === category.id)
            .map((category) => {
              const members = facultyMembers
                .filter((member) => member.memberships.some((membership) => membership.category === category.id))
                .sort((a, b) => {
                  const aOrder = a.memberships.find((membership) => membership.category === category.id)?.serial ?? 0;
                  const bOrder = b.memberships.find((membership) => membership.category === category.id)?.serial ?? 0;
                  return aOrder - bOrder;
                });
              return (
                <section key={category.id} className="faculty-category" aria-labelledby={`faculty-${category.id}`}>
                  <div className="faculty-category-heading">
                    <span>{String(category.serial).padStart(2, "0")}</span>
                    <div>
                      <h3 id={`faculty-${category.id}`}>{lang === "en" ? category.title.en : category.title.bn}</h3>
                      {category.subtitle && <p>{lang === "en" ? category.subtitle.en : category.subtitle.bn}</p>}
                    </div>
                  </div>
                  <div className={`faculty-grid faculty-grid-${category.id}`}>
                    {members.map((member) => (
                      <article className="faculty-card" key={`${category.id}-${member.id}`}>
                        <div className="faculty-photo">
                          {member.image ? (
                            <img src={member.image} alt={lang === "en" ? member.name.en : member.name.bn} loading="lazy" />
                          ) : (
                            <div className="faculty-placeholder" role="img" aria-label={lang === "en" ? `Portrait pending for ${member.name.en}` : `${member.name.bn} এর ছবি প্রয়োজন`}>
                              <span>JLI</span>
                              <small>{lang === "en" ? "Portrait pending" : "চিত্র প্রয়োজন"}</small>
                            </div>
                          )}
                        </div>
                        <div className="faculty-card-content">
                          <p className="faculty-category-label">{lang === "en" ? category.title.en : category.title.bn}</p>
                          <h4>{lang === "en" ? member.name.en : member.name.bn}</h4>
                          {lang === "bn" && <p className="faculty-english-name">{member.name.en}</p>}
                          <p className="faculty-designation">{lang === "en" ? member.designation.en : member.designation.bn}</p>
                          {member.qualifications.length > 0 && (
                            <ul className="faculty-qualifications">
                              {member.qualifications.map((qualification) => (
                                <li key={qualification.en}>{lang === "en" ? qualification.en : qualification.bn}</li>
                              ))}
                            </ul>
                          )}
                          <button type="button" className="faculty-profile-button" onClick={() => setSelectedFacultyId(member.id)}>
                            {lang === "en" ? "View Profile" : "প্রোফাইল দেখুন"}
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}

          {selectedFacultyId && (() => {
            const member = facultyMembers.find((item) => item.id === selectedFacultyId);
            if (!member) return null;
            return (
              <div className="faculty-modal-backdrop" role="presentation" onMouseDown={(event) => {
                if (event.target === event.currentTarget) setSelectedFacultyId(null);
              }}>
                <section className="faculty-modal" role="dialog" aria-modal="true" aria-labelledby="faculty-modal-title">
                  <button type="button" className="faculty-modal-close" aria-label={lang === "en" ? "Close profile" : "প্রোফাইল বন্ধ করুন"} onClick={() => setSelectedFacultyId(null)}>
                    <X size={20} aria-hidden="true" />
                  </button>
                  <p className="faculty-category-label">{lang === "en" ? "Faculty profile" : "ফ্যাকাল্টি প্রোফাইল"}</p>
                  <h3 id="faculty-modal-title">{lang === "en" ? member.name.en : member.name.bn}</h3>
                  {lang === "en" && member.name.bn !== member.name.en && <p className="faculty-modal-bn">{member.name.bn}</p>}
                  {lang === "bn" && <p className="faculty-modal-bn">{member.name.en}</p>}
                  <p className="faculty-modal-designation">{lang === "en" ? member.designation.en : member.designation.bn}</p>
                  {member.qualifications.length > 0 && (
                    <ul className="faculty-qualifications">
                      {member.qualifications.map((qualification) => (
                        <li key={qualification.en}>{lang === "en" ? qualification.en : qualification.bn}</li>
                      ))}
                    </ul>
                  )}
                  {member.chamberAddress && (
                    <div className="faculty-chamber">
                      <span>{lang === "en" ? "Court Chamber" : "কোর্ট চেম্বার"}</span>
                      <p>{lang === "en" ? member.chamberAddress.en : member.chamberAddress.bn}</p>
                    </div>
                  )}
                </section>
              </div>
            );
          })()}
        </div>
      </section>

      <section id="resources" className="bg-paper px-5 py-16 text-ink md:px-8 md:py-24">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-[11px] tracking-[0.24em] text-gold uppercase">{sections.resources.kicker}</p>
          <h2 className="font-display mt-3 text-4xl md:text-6xl">{sections.resources.title}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/65">{sections.resources.intro}</p>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {sections.resources.items.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex min-h-20 items-center gap-3 border border-ink/10 bg-white px-4 py-5">
                  <Icon className="shrink-0 text-gold" size={20} strokeWidth={1.7} aria-hidden="true" />
                  <span className="font-display text-lg font-semibold">{item.title}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-ink/55">{sections.resources.note}</p>
        </div>
      </section>

      <section id="contact" className="mx-auto grid max-w-[1400px] gap-10 px-5 py-20 md:grid-cols-2 md:px-8">
        <div>
          <p className="text-[11px] tracking-[0.24em] text-gold uppercase">{t.contactKicker}</p>
          <h2 className="font-display mt-3 text-5xl md:text-6xl">{t.contactTitle}</h2>
          <p className="mt-5 max-w-md text-mist">{t.contactBody}</p>
          <a href="mailto:ad.parvez.cht@gmail.com" className="mt-6 inline-block text-gold-2">
            {t.mailNote}
          </a>
          <div className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
            <address className="not-italic text-sm leading-relaxed text-mist">
              <strong className="block text-paper">{lang === "en" ? "Chattogram Chamber" : "চট্টগ্রাম চেম্বার"}</strong>
              Room 3023, 3rd Floor<br />Court Hill, Chattogram, Bangladesh
            </address>
            <address className="not-italic text-sm leading-relaxed text-mist">
              <strong className="block text-paper">{lang === "en" ? "Supreme Court Chamber" : "সুপ্রিম কোর্ট চেম্বার"}</strong>
              Abdul Baset Mazumder & Associates<br />Room 226 & 223 (Old), 2nd Floor<br />Supreme Court Bar Association Building, Dhaka
            </address>
          </div>
        </div>
        <form onSubmit={submit} className="grid gap-3 border border-line p-5 md:p-7">
          <label className="text-[11px] tracking-[0.16em] text-mute uppercase">
            {t.name}
            <input name="name" required className="mt-2 w-full border border-line bg-transparent px-3 py-3 text-sm text-paper outline-none focus:border-gold" />
          </label>
          <label className="text-[11px] tracking-[0.16em] text-mute uppercase">
            {t.email}
            <input name="email" type="email" required className="mt-2 w-full border border-line bg-transparent px-3 py-3 text-sm text-paper outline-none focus:border-gold" />
          </label>
          <label className="text-[11px] tracking-[0.16em] text-mute uppercase">
            {t.phone}
            <input name="phone" type="tel" className="mt-2 w-full border border-line bg-transparent px-3 py-3 text-sm text-paper outline-none focus:border-gold" />
          </label>
          <label className="text-[11px] tracking-[0.16em] text-mute uppercase">
            {t.education}
            <input name="education" type="text" className="mt-2 w-full border border-line bg-transparent px-3 py-3 text-sm text-paper outline-none focus:border-gold" />
          </label>
          <label className="text-[11px] tracking-[0.16em] text-mute uppercase">
            {t.pathway}
            <select name="pathway" value={selectedCourse} onChange={(event) => setSelectedCourse(event.target.value)} className="mt-2 w-full border border-line bg-ink px-3 py-3 text-sm outline-none focus:border-gold">
              {courses.map((item) => (
                <option key={item.no} value={item.en}>
                  {lang === "en" ? item.en : item.bn}
                </option>
              ))}
            </select>
          </label>
          <label className="text-[11px] tracking-[0.16em] text-mute uppercase">
            {t.message}
            <textarea name="message" rows={4} className="mt-2 w-full border border-line bg-transparent px-3 py-3 text-sm outline-none focus:border-gold" />
          </label>
          <label className="flex gap-3 text-sm text-mist">
            <input type="checkbox" required className="mt-1 accent-gold" />
            {t.consent}
          </label>
          <button type="submit" className="mt-2 bg-gold px-5 py-3 text-[11px] tracking-[0.2em] text-ink uppercase">
            {t.send}
          </button>
        </form>
      </section>

      <footer className="border-t border-line px-5 py-6 text-[11px] tracking-[0.16em] text-mute uppercase md:px-8">
        <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-3">
          <span>{t.foot}</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
