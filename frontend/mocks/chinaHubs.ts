export interface ChinaHub {
  slug: "guangzhou" | "kunming" | "shanghai" | "beijing";
  cityMatch: string;
  name: string;
  nameBn: string;
  tagline: string;
  taglineBn: string;
  flightFromDhaka: string;
  flightFromDhakaBn: string;
  overview: string;
  overviewBn: string;
  keyFocus: string[];
  keyFocusBn: string[];
}

export const CHINA_HUBS: ChinaHub[] = [
  {
    slug: "guangzhou",
    cityMatch: "Guangzhou",
    name: "Guangzhou Medical Hub",
    nameBn: "গুয়াংজু মেডিকেল হাব",
    tagline: "Southern China Oncology, Ophthalmology & Academic Tertiary Network",
    taglineBn: "দক্ষিণ চীনের অনকোলজি, চক্ষু ও শীর্ষ অ্যাকাডেমিক হাসপাতাল নেটওয়ার্ক",
    flightFromDhaka: "Direct flight ~3.5–4 hours (DAC → CAN)",
    flightFromDhakaBn: "সরাসরি ফ্লাইট ~৩.৫–৪ ঘণ্টা (ঢাকা → গুয়াংজু)",
    overview:
      "Guangzhou is a major medical gateway for Bangladeshi patients, offering direct flights from Dhaka alongside leading national cancer centers (SYSUCC), top eye institutes (ZOC), and Sun Yat-Sen University affiliated hospitals.",
    overviewBn:
      "ঢাকা থেকে সরাসরি ফ্লাইট সুবিধাসম্পন্ন গুয়াংজু বাংলাদেশি রোগীদের জন্য অন্যতম প্রধান গন্তব্য। এখানে সান ইয়াত-সেন ক্যান্সার সেন্টার (SYSUCC), ঝংশান চক্ষু ইনস্টিটিউট (ZOC) এবং শীর্ষস্থানীয় জেনারেল হাসপাতালসমূহ অবস্থিত।",
    keyFocus: ["Oncology & Immunotherapy", "Ophthalmology (ZOC)", "Organ & Renal Care", "Minimally Invasive Cancer Care"],
    keyFocusBn: ["অনকোলজি ও ইমিউনোথেরাপি", "চক্ষু চিকিৎসা (ZOC)", "কিডনি ও অঙ্গ প্রতিস্থাপন", "মিনিমালি ইনভেসিভ ক্যান্সার কেয়ার"],
  },
  {
    slug: "kunming",
    cityMatch: "Kunming",
    name: "Kunming Medical Hub",
    nameBn: "কুনমিং মেডিকেল হাব",
    tagline: "Closest China Medical Gateway from Dhaka (~2.5–3 hrs)",
    taglineBn: "ঢাকা থেকে সবচেয়ে কাছের চীনা মেডিকেল হাব (~২.৫–৩ ঘণ্টা)",
    flightFromDhaka: "Direct flight ~2.5–3 hours (DAC → KMG)",
    flightFromDhakaBn: "সরাসরি ফ্লাইট ~২.৫–৩ ঘণ্টা (ঢাকা → কুনমিং)",
    overview:
      "Kunming is the closest Chinese medical hub to Bangladesh—shorter in flight time than many regional destinations. It hosts Perennial Medical City, Fuwai Yunnan Cardiovascular Hospital, and Yunnan Cancer Hospital.",
    overviewBn:
      "ভৌগোলিকভাবে কুনমিং বাংলাদেশ থেকে সবচেয়ে কাছের চীনা চিকিৎসা শহর। মাত্র ২.৫–৩ ঘণ্টার সরাসরি ফ্লাইটে এখানে পেরেনিয়াল মেডিকেল সিটি, ফুওয়াই ইউনান কার্ডিওভাসকুলার হাসপাতাল ও ইউনান ক্যান্সার হাসপাতাল রয়েছে।",
    keyFocus: ["Cardiovascular Care (Fuwai)", "Oncology", "Integrated Multi-Specialty", "Rehabilitation"],
    keyFocusBn: ["কার্ডিওভাসকুলার কেয়ার (ফুওয়াই)", "অনকোলজি", "মাল্টি-স্পেশালিটি সেবা", "পুনর্বাসন চিকিৎসা"],
  },
  {
    slug: "shanghai",
    cityMatch: "Shanghai",
    name: "Shanghai Medical Hub",
    nameBn: "সাংহাই মেডিকেল হাব",
    tagline: "Eastern China Neurosurgery, Cardiology & International Hospitals",
    taglineBn: "পূর্ব চীনের নিউরোসার্জারি, কার্ডিওলজি ও ইন্টারন্যাশনাল হাসপাতাল হাব",
    flightFromDhaka: "1-stop flight ~7–9 hours via Kunming or Guangzhou (DAC → PVG)",
    flightFromDhakaBn: "১-স্টপ ফ্লাইট ~৭–৯ ঘণ্টা কুনমিং বা গুয়াংজু হয়ে (ঢাকা → সাংহাই)",
    overview:
      "Shanghai brings together globally recognized Fudan and Jiao Tong University teaching hospitals—such as Huashan, Ruijin, Renji, and Zhongshan—alongside JCI-accredited international hospitals like Jiahui.",
    overviewBn:
      "সাংহাইয়ে ফুদান ও জিয়াও তং বিশ্ববিদ্যালয়ের বিশ্বখ্যাত হুয়াশান, রুইজিন, রেনজি ও ঝংশান হাসপাতালের পাশাপাশি JCI অনুমোদিত জিয়াহুই ইন্টারন্যাশনাল হাসপাতাল অবস্থিত।",
    keyFocus: ["Neurosurgery (Huashan)", "Cardiology & Hepatology", "Orthopaedics & Sports", "International Care (Jiahui)"],
    keyFocusBn: ["নিউরোসার্জারি (হুয়াশান)", "কার্ডিওলজি ও লিভার কেয়ার", "অর্থোপেডিকস", "ইন্টারন্যাশনাল কেয়ার (জিয়াহুই)"],
  },
  {
    slug: "beijing",
    cityMatch: "Beijing",
    name: "Beijing Medical Hub",
    nameBn: "বেইজিং মেডিকেল হাব",
    tagline: "National Apex Referral Centers for Complex Oncology, Neuro & Eye Care",
    taglineBn: "জটিল ক্যান্সার, নিউরো ও চক্ষু চিকিৎসার জাতীয় শীর্ষ রেফারেল কেন্দ্র",
    flightFromDhaka: "1-stop flight ~8–10 hours via Kunming or Guangzhou (DAC → PEK/PKX)",
    flightFromDhakaBn: "১-স্টপ ফ্লাইট ~৮–১০ ঘণ্টা কুনমিং বা গুয়াংজু হয়ে (ঢাকা → বেইজিং)",
    overview:
      "Beijing houses China's national apex medical institutions, including Peking Union Medical College Hospital (PUMCH), Cancer Hospital CAMS, Beijing Tiantan Hospital (neurosurgery), and Beijing Tongren Hospital (ophthalmology).",
    overviewBn:
      "বেইজিংয়ে চীনের জাতীয় শীর্ষ মেডিকেল প্রতিষ্ঠানসমূহ অবস্থিত—যার মধ্যে পিকিং ইউনিয়ন মেডিকেল কলেজ হাসপাতাল (PUMCH), ক্যান্সার হাসপাতাল CAMS, তিয়ানতান নিউরো হাসপাতাল এবং টংরেন চক্ষু হাসপাতাল অন্যতম।",
    keyFocus: ["National Cancer Center (CAMS)", "Neurosurgery (Tiantan)", "Ophthalmology (Tongren)", "Complex Diagnostics (PUMCH)"],
    keyFocusBn: ["ন্যাশনাল ক্যান্সার সেন্টার (CAMS)", "নিউরোসার্জারি (তিয়ানতান)", "চক্ষু চিকিৎসা (টংরেন)", "জটিল ডায়াগনস্টিকস (PUMCH)"],
  },
];

export const CHINA_SPECIALTY_GUIDES = [
  {
    id: "oncology",
    title: "Oncology & Immunotherapy",
    titleBn: "অনকোলজি ও ইমিউনোথেরাপি",
    summary:
      "Plain-language access to multidisciplinary tumor boards, targeted therapies, minimally invasive interventional oncology, and CAR-T cellular immunotherapy protocols at national cancer centers.",
    summaryBn:
      "জাতীয় ক্যান্সার সেন্টারে মাল্টিডিসিপ্লিনারি টিউমার বোর্ড, টার্গেটেড থেরাপি, মিনিমালি ইনভেসিভ ইন্টারভেনশনাল অনকোলজি এবং CAR-T সেলুলার ইমিউনোথেরাপির সহজ ও স্পষ্ট ব্যাখ্যা।",
    highlights: ["Multidisciplinary Tumor Boards", "Targeted & CAR-T Immunotherapy", "Minimally Invasive Tumor Ablation"],
    highlightsBn: ["মাল্টিডিসিপ্লিনারি টিউমার বোর্ড", "টার্গেটেড ও CAR-T ইমিউনোথেরাপি", "মিনিমালি ইনভেসিভ চিকিৎসা"],
  },
  {
    id: "fertility",
    title: "Fertility & Genetics",
    titleBn: "ফার্টিলিটি ও জেনেটিক্স",
    summary:
      "High-volume reproductive medicine centers (such as CITIC-Xiangya) offering IVF, ICSI, genetic carrier screening, and Pre-Implantation Genetic Testing (PGT-A/M) for complex cases.",
    summaryBn:
      "উচ্চ-সফলতাসম্পন্ন রিপ্রোডাক্টিভ মেডিসিন সেন্টারে (যেমন CITIC-Xiangya) IVF, ICSI, জেনেটিক স্ক্রিনিং এবং জটিল বন্ধ্যাত্বের আধুনিক চিকিৎসা।",
    highlights: ["IVF & ICSI Protocols", "PGT-A / PGT-M Genetic Testing", "High-Volume Embryology Labs"],
    highlightsBn: ["IVF ও ICSI প্রোটোকল", "PGT-A / PGT-M জেনেটিক টেস্ট", "আধুনিক এমব্রায়োলজি ল্যাব"],
  },
  {
    id: "ophthalmology",
    title: "Ophthalmology & Eye Care",
    titleBn: "চক্ষু চিকিৎসা (অপথ্যালমোলজি)",
    summary:
      "Sub-specialty eye institutes like Zhongshan Ophthalmic Center (ZOC) and Beijing Tongren handle complex retinal detachment, corneal transplants, pediatric eye conditions, and glaucoma.",
    summaryBn:
      "ঝংশান অপথ্যালমিক সেন্টার (ZOC) এবং বেইজিং টংরেন হাসপাতালে জটিল রেটিনা, কর্নিয়া প্রতিস্থাপন, গ্লুকোমা ও শিশুদের চক্ষু রোগের বিশেষায়িত চিকিৎসা।",
    highlights: ["Vitreoretinal Microsurgery", "Corneal & Glaucoma Care", "Pediatric Ophthalmology"],
    highlightsBn: ["রেটিনা মাইক্রোসার্জারি", "কর্নিয়া ও গ্লুকোমা কেয়ার", "শিশু চক্ষু চিকিৎসা"],
  },
  {
    id: "tcm-rehab",
    title: "TCM & Rehabilitation",
    titleBn: "টিসিএম (TCM) ও পুনর্বাসন",
    summary:
      "Evidence-guided Traditional Chinese Medicine (TCM) combined with modern neuro-rehabilitation, post-stroke recovery, and oncology supportive care to improve strength and recovery.",
    summaryBn:
      "আধুনিক নিউরো-রিহ্যাবিলিটেশন, স্ট্রোক-পরবর্তী রিকভারি এবং ক্যান্সার সাপোর্টিভ কেয়ারের সাথে প্রমাণ-ভিত্তিক ট্র্যাডিশনাল চাইনিজ মেডিসিন (TCM)-এর সমন্বিত চিকিৎসা।",
    highlights: ["Post-Stroke & Neuro Rehab", "Integrative Oncology Support", "Pain & Mobility Recovery"],
    highlightsBn: ["স্ট্রোক ও নিউরো রিহ্যাব", "সমন্বিত অনকোলজি সাপোর্ট", "ব্যথা ও চলাচল পুনর্বাসন"],
  },
];

export const CHINA_COST_COMPARISON = [
  {
    procedure: "Oncology Evaluation & Initial Cycle",
    procedureBn: "অনকোলজি মূল্যায়ন ও প্রাথমিক সাইকেল",
    china: "$2,500 – $6,500",
    thailand: "$4,500 – $11,000",
    india: "$2,200 – $5,500",
    local: "$1,800 – $4,500",
  },
  {
    procedure: "Cardiac Bypass (CABG)",
    procedureBn: "কার্ডিয়াক বাইপাস সার্জারি (CABG)",
    china: "$8,000 – $14,000",
    thailand: "$15,000 – $24,000",
    india: "$5,500 – $9,500",
    local: "$4,500 – $8,000",
  },
  {
    procedure: "IVF + Genetic Screening (PGT-A)",
    procedureBn: "IVF ও জেনেটিক স্ক্রিনিং (PGT-A)",
    china: "$4,500 – $7,500",
    thailand: "$6,500 – $11,000",
    india: "$3,500 – $6,000",
    local: "$3,000 – $5,500 (limited PGT)",
  },
  {
    procedure: "Complex Retinal / Eye Microsurgery",
    procedureBn: "জটিল রেটিনা / চক্ষু মাইক্রোসার্জারি",
    china: "$1,800 – $4,200",
    thailand: "$3,200 – $6,500",
    india: "$1,500 – $3,500",
    local: "$1,200 – $3,000",
  },
];

export const CHINA_PRACTICAL_GUIDE = [
  {
    title: "Medical Visa & Hospital Invitation",
    titleBn: "মেডিকেল ভিসা ও হাসপাতালের আমন্ত্রণপত্র",
    desc: "We coordinate the official hospital invitation letter and appointment confirmation required for your Chinese visa application at the Chinese Embassy/Visa Center in Dhaka.",
    descBn: "ঢাকায় চীনা দূতাবাস বা ভিসা সেন্টারে আবেদনের জন্য প্রয়োজনীয় হাসপাতালের অফিশিয়াল ইনভাইটেশন লেটার ও অ্যাপয়েন্টমেন্ট কনফার্মেশন আমরা সংগ্রহ করি।",
  },
  {
    title: "Realistic Travel Routes from Dhaka",
    titleBn: "ঢাকা থেকে বাস্তবসম্মত ভ্রমণ রুট",
    desc: "Direct flights operate from Dhaka (DAC) to Kunming (~2.5–3 hrs) and Guangzhou (~3.5–4 hrs). Shanghai and Beijing are reached via a single short connection through Kunming or Guangzhou.",
    descBn: "ঢাকা (DAC) থেকে কুনমিং (~২.৫–৩ ঘণ্টা) ও গুয়াংজু (~৩.৫–৪ ঘণ্টা) সরাসরি ফ্লাইট রয়েছে। সাংহাই ও বেইজিংয়ে কুনমিং বা গুয়াংজু হয়ে সহজেই যাওয়া যায়।",
  },
  {
    title: "Accommodation Near Hospitals",
    titleBn: "হাসপাতালের কাছাকাছি আবাসন",
    desc: "Clean serviced apartments and family-friendly hotels are arranged within 5–15 minutes of each hospital hub, with kitchen access options for long-stay patients.",
    descBn: "প্রতিটি হাসপাতালের ৫–১৫ মিনিট দূরত্বের মধ্যে পরিবার-বান্ধব হোটেল বা সার্ভিসড অ্যাপার্টমেন্টের ব্যবস্থা করা হয়, যেখানে দীর্ঘমেয়াদি রোগীদের জন্য রান্নার সুবিধাও থাকে।",
  },
  {
    title: "Language & Interpreter Support",
    titleBn: "ভাষা ও দোভাষী সহায়তা",
    desc: "Bilingual medical coordinators (Bengali/English–Mandarin) assist with hospital registration, doctor consultations, lab tests, and pharmacy instructions.",
    descBn: "হাসপাতালে রেজিস্ট্রেশন, ডাক্তারের পরামর্শ, ল্যাব টেস্ট ও ওষুধের নির্দেশনা বুঝতে বাংলা/ইংরেজি–ম্যান্ডারিন দোভাষী সমন্বয়কারী সহায়তা করেন।",
  },
  {
    title: "Payment & Currency (RMB / CNY)",
    titleBn: "পেমেন্ট ও মুদ্রা (RMB / CNY)",
    desc: "Hospitals bill in Chinese Yuan (RMB). Patients can link international Visa/Mastercard to Alipay or WeChat Pay, use bank wire transfers for inpatient deposits, or carry declared USD/CNY.",
    descBn: "হাসপাতালে বিল চাইনিজ ইউয়ান (RMB)-এ পরিশোধ হয়। রোগীরা আন্তর্জাতিক কার্ড Alipay বা WeChat Pay-তে যুক্ত করতে পারেন অথবা ব্যাংক ট্রান্সফার ও অনুমোদিত বৈদেশিক মুদ্রা ব্যবহার করতে পারেন।",
  },
  {
    title: "What to Bring Checklist",
    titleBn: "সাথে যা আনতে হবে (চেকলিস্ট)",
    desc: "Bring your valid passport (6+ months validity), printed & digital medical reports, DICOM imaging (CT/MRI/PET-CT on USB or CD), pathology slides/blocks if applicable, and current prescriptions.",
    descBn: "বৈধ পাসপোর্ট (কমপক্ষে ৬ মাস মেয়াদ), প্রিন্ট ও ডিজিটাল মেডিকেল রিপোর্ট, CT/MRI/PET-CT ডিস্ক বা পেনড্রাইভ, প্রয়োজনে বায়োপসি স্লাইড/ব্লক এবং চলমান ওষুধের তালিকা সাথে আনুন।",
  },
];

export const CHINA_REASSURANCE_ITEMS = [
  {
    title: "How China Differs & Grade 3A (三甲) Accreditation",
    titleBn: "চীন কেন ভিন্ন ও গ্রেড ৩এ (三甲) স্বীকৃতি",
    desc: "China's top public university hospitals hold 'Grade 3A' (三甲) status—the highest national tier for clinical volume, research, and sub-specialty depth—while international centers like Jiahui and Modern Cancer also hold JCI accreditation.",
    descBn: "চীনের শীর্ষ বিশ্ববিদ্যালয় হাসপাতালগুলো 'গ্রেড ৩এ' (三甲) মর্যাদাসম্পন্ন—যা সর্বোচ্চ জাতীয় ক্লিনিক্যাল মানদণ্ড। পাশাপাশি জিয়াহুই ও মডার্ন ক্যান্সারের মতো হাসপাতাল JCI স্বীকৃত।",
  },
  {
    title: "Language & Communication Worry",
    titleBn: "ভাষা নিয়ে দুশ্চিন্তা",
    desc: "You do not need to speak Mandarin. Dedicated medical interpreters accompany consultations and translate clinical summaries into English/Bengali.",
    descBn: "ম্যান্ডারিন জানার প্রয়োজন নেই। চিকিৎসা পরামর্শ ও রিপোর্ট বুঝতে আপনার সাথে সার্বক্ষণিক মেডিকেল দোভাষী থাকবেন।",
  },
  {
    title: "Food & Halal Dining Options",
    titleBn: "খাবার ও হালাল খাবারের সুবিধা",
    desc: "Kunming, Guangzhou, Shanghai, and Beijing all have established Halal restaurants and Muslim quarters near major hospitals, plus serviced apartments for home cooking.",
    descBn: "কুনমিং, গুয়াংজু, সাংহাই ও বেইজিংয়ের প্রধান হাসপাতালগুলোর কাছেই হালাল রেস্তোরাঁ এবং বাসায় রান্নার সুবিধাসম্পন্ন অ্যাপার্টমেন্ট সহজলভ্য।",
  },
  {
    title: "Safety & Distance from Dhaka",
    titleBn: "নিরাপত্তা ও ঢাকা থেকে দূরত্ব",
    desc: "Major Chinese medical cities are safe, clean, and well-connected by metro and hospital transfers. Kunming is only ~2.5–3 hours from Dhaka by air.",
    descBn: "চীনের প্রধান মেডিকেল শহরগুলো অত্যন্ত নিরাপদ ও সুশৃঙ্খল। কুনমিং ঢাকা থেকে আকাশপথে মাত্র ২.৫–৩ ঘণ্টার দূরত্বে অবস্থিত।",
  },
];
