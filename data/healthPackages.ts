/**
 * Configurable Demonstration Data for Packages Page Design — Health Packages Page.
 *
 * NOTE: Package listings, demo prices, test counts, and indicative timeframes
 * below are structured demonstration content intended to be replaced by live
 * partner laboratory inventory and pincode-specific pricing when connected to
 * the backend booking service.
 */

export const PACKAGE_CATEGORIES = [
  "All Packages",
  "Basic Health Checkup",
  "Full Body Checkup",
  "Advanced Health Checkup",
  "Men's Health",
  "Women's Health",
  "Diabetes Screening",
  "Heart Health",
  "Thyroid Profile",
  "Vitamin & Nutrition",
  "Senior Citizen Packages",
] as const;

export type PackageCategory = (typeof PACKAGE_CATEGORIES)[number];
export type SpecificCategory = Exclude<PackageCategory, "All Packages">;

export interface TestItem {
  name: string;
  description: string;
}

export interface TestCategoryGroup {
  category: string;
  tests: TestItem[];
}

export type PackageIconKey =
  | "activity"
  | "sparkles"
  | "shield"
  | "heart"
  | "userCheck"
  | "droplets"
  | "sun"
  | "heartHandshake";

export interface HealthPackage {
  id: string;
  slug: string;
  name: string;
  primaryCategory: SpecificCategory;
  categories: SpecificCategory[];
  shortDescription: string;
  featured?: boolean;
  editorialTag?: string;
  /** Indicative demo price in INR */
  price: number;
  /** Only set when a genuine demo offer exists */
  originalPrice?: number;
  collectionChargeNote: string;
  /** Exact count of included tests listed in `includedTestGroups` */
  testCount: number;
  /** Parameter count shown when specified for the bundle */
  parameterCount?: number;
  reportTimeframe?: string;
  fastingRequired: boolean;
  fastingInfo: string;
  preparationInstructions: string[];
  homeCollectionAvailable: boolean;
  homeCollectionLabel: string;
  iconKey: PackageIconKey;
  includedTestGroups: TestCategoryGroup[];
}

export const IS_DEMO_DATA = true;

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: "essential-health",
    slug: "essential-health-package",
    name: "Essential Health Package",
    primaryCategory: "Basic Health Checkup",
    categories: ["Basic Health Checkup", "Diabetes Screening", "Thyroid Profile"],
    shortDescription:
      "Foundational preventive screening covering blood health, blood sugar, liver, kidney, and thyroid essentials.",
    price: 799,
    originalPrice: 1199,
    collectionChargeNote: "Collection charges may vary by pincode & partner lab",
    testCount: 6,
    parameterCount: 42,
    reportTimeframe: "Typically 24–36 hrs (lab dependent)",
    fastingRequired: true,
    fastingInfo: "8–10 hours overnight fasting recommended",
    preparationInstructions: [
      "Avoid food and sweetened beverages for 8–10 hours before sample collection; plain water is permitted.",
      "Avoid strenuous exercise and alcohol for 24 hours prior to testing.",
      "Inform the phlebotomist of any regular morning medications.",
    ],
    homeCollectionAvailable: true,
    homeCollectionLabel: "Home collection available in select pincodes",
    iconKey: "activity",
    includedTestGroups: [
      {
        category: "Blood & Haematology",
        tests: [
          {
            name: "Complete Blood Count (CBC)",
            description:
              "Evaluates red blood cells, white blood cells, haemoglobin, and platelets.",
          },
        ],
      },
      {
        category: "Diabetes Screening",
        tests: [
          {
            name: "Fasting Blood Sugar (FBS)",
            description:
              "Measures baseline blood glucose level after overnight fasting.",
          },
        ],
      },
      {
        category: "Liver Health",
        tests: [
          {
            name: "Liver Function Test (LFT)",
            description:
              "Checks liver enzymes, bilirubin, and serum protein markers.",
          },
        ],
      },
      {
        category: "Kidney Health",
        tests: [
          {
            name: "Kidney Function Test (KFT)",
            description:
              "Assesses urea, creatinine, and electrolyte balance for renal screening.",
          },
        ],
      },
      {
        category: "Heart Health",
        tests: [
          {
            name: "Lipid Profile",
            description:
              "Measures total cholesterol, HDL, LDL, VLDL, and triglycerides.",
          },
        ],
      },
      {
        category: "Thyroid Health",
        tests: [
          {
            name: "Thyroid Profile (T3, T4, TSH)",
            description:
              "Screens thyroid hormone balance affecting metabolism and energy.",
          },
        ],
      },
    ],
  },
  {
    id: "advanced-health",
    slug: "advanced-health-package",
    name: "Advanced Health Package",
    primaryCategory: "Advanced Health Checkup",
    categories: [
      "Advanced Health Checkup",
      "Full Body Checkup",
      "Heart Health",
      "Diabetes Screening",
      "Thyroid Profile",
      "Vitamin & Nutrition",
    ],
    shortDescription:
      "Expanded preventive diagnostic bundle adding HbA1c, Vitamin D, Vitamin B12, and iron studies to core organ panels.",
    featured: true,
    editorialTag: "Featured Bundle",
    price: 1699,
    originalPrice: 2499,
    collectionChargeNote: "Home collection fee shown at lab selection",
    testCount: 9,
    parameterCount: 68,
    reportTimeframe: "Typically 24–48 hrs (lab dependent)",
    fastingRequired: true,
    fastingInfo: "10–12 hours fasting required for lipid & glucose accuracy",
    preparationInstructions: [
      "Fast for 10–12 hours overnight; plain water is encouraged to stay hydrated.",
      "Pause non-essential vitamin supplements for 24 hours if advised by your physician.",
      "Carry or keep previous diagnostic reports handy for your doctor's comparison.",
    ],
    homeCollectionAvailable: true,
    homeCollectionLabel: "Home collection available in select pincodes",
    iconKey: "sparkles",
    includedTestGroups: [
      {
        category: "Blood & Haematology",
        tests: [
          {
            name: "Complete Blood Count (CBC)",
            description:
              "Comprehensive cellular blood count including haemoglobin and platelet indices.",
          },
          {
            name: "Iron Studies (Serum Iron & TIBC)",
            description:
              "Evaluates iron availability and binding capacity to screen for deficiency.",
          },
        ],
      },
      {
        category: "Diabetes Screening",
        tests: [
          {
            name: "Fasting Blood Sugar (FBS)",
            description: "Assesses fasting plasma glucose levels.",
          },
          {
            name: "HbA1c (Glycated Haemoglobin)",
            description:
              "Reflects average blood glucose control over the past 2–3 months.",
          },
        ],
      },
      {
        category: "Liver Health",
        tests: [
          {
            name: "Liver Function Test (LFT)",
            description:
              "Comprehensive hepatic panel checking enzymes, albumin, and bilirubin.",
          },
        ],
      },
      {
        category: "Kidney Health",
        tests: [
          {
            name: "Kidney Function Test (KFT)",
            description:
              "Screens creatinine, blood urea nitrogen, uric acid, and electrolytes.",
          },
        ],
      },
      {
        category: "Heart Health",
        tests: [
          {
            name: "Lipid Profile",
            description:
              "Evaluates cholesterol fractions and cardiovascular lipid ratios.",
          },
        ],
      },
      {
        category: "Thyroid Health",
        tests: [
          {
            name: "Thyroid Profile (T3, T4, TSH)",
            description: "Checks primary thyroid hormones and TSH levels.",
          },
        ],
      },
      {
        category: "Vitamins & Nutrition",
        tests: [
          {
            name: "Vitamin B12 & Vitamin D (25-OH)",
            description:
              "Screens two common micronutrient deficiencies linked to fatigue and bone health.",
          },
        ],
      },
    ],
  },
  {
    id: "comprehensive-health",
    slug: "comprehensive-health-package",
    name: "Comprehensive Health Package",
    primaryCategory: "Full Body Checkup",
    categories: [
      "Full Body Checkup",
      "Heart Health",
      "Diabetes Screening",
      "Thyroid Profile",
      "Vitamin & Nutrition",
    ],
    shortDescription:
      "Thorough whole-body preventive evaluation with metabolic, cardiac inflammation, mineral, and urine screening.",
    price: 2299,
    originalPrice: 3199,
    collectionChargeNote: "Transparent partner lab pricing shown before checkout",
    testCount: 10,
    parameterCount: 78,
    reportTimeframe: "Typically 24–48 hrs (lab dependent)",
    fastingRequired: true,
    fastingInfo: "10–12 hours overnight fasting required",
    preparationInstructions: [
      "Complete 10–12 hours of fasting before morning blood draw.",
      "Collect a clean mid-stream urine sample if urine routine is included by the partner lab.",
      "Avoid high-fat meals the evening prior to testing.",
    ],
    homeCollectionAvailable: true,
    homeCollectionLabel: "Home collection available where offered",
    iconKey: "shield",
    includedTestGroups: [
      {
        category: "Blood & Haematology",
        tests: [
          {
            name: "Complete Blood Count (CBC)",
            description: "Full haematological profile with differential counts.",
          },
          {
            name: "ESR (Erythrocyte Sedimentation Rate)",
            description:
              "Non-specific marker used alongside other tests to observe inflammation.",
          },
        ],
      },
      {
        category: "Diabetes Screening",
        tests: [
          {
            name: "Fasting Blood Sugar (FBS)",
            description: "Baseline fasting glucose reading.",
          },
          {
            name: "HbA1c",
            description: "Three-month average blood sugar indicator.",
          },
        ],
      },
      {
        category: "Heart Health",
        tests: [
          {
            name: "Lipid Profile",
            description: "Detailed cholesterol and triglyceride breakdown.",
          },
        ],
      },
      {
        category: "Liver & Kidney Health",
        tests: [
          {
            name: "Liver Function Test (LFT)",
            description: "Assesses liver enzymes, proteins, and bilirubin.",
          },
          {
            name: "Kidney Function Test (KFT) with Electrolytes",
            description: "Checks renal filtration markers, sodium, potassium, and chloride.",
          },
        ],
      },
      {
        category: "Thyroid Health",
        tests: [
          {
            name: "Thyroid Profile (T3, T4, TSH)",
            description: "Full routine thyroid screening panel.",
          },
        ],
      },
      {
        category: "Vitamins & Nutrition",
        tests: [
          {
            name: "Vitamin D (25-Hydroxy) & Calcium",
            description: "Supports bone mineralization and vitamin status assessment.",
          },
          {
            name: "Vitamin B12",
            description: "Checks cobalamin levels for nerve and blood cell health.",
          },
        ],
      },
    ],
  },
  {
    id: "complete-body-wellness",
    slug: "complete-body-wellness-package",
    name: "Complete Body Wellness Package",
    primaryCategory: "Full Body Checkup",
    categories: [
      "Full Body Checkup",
      "Advanced Health Checkup",
      "Heart Health",
      "Vitamin & Nutrition",
    ],
    shortDescription:
      "All-in-one preventive panel with cardiac risk markers, iron profile, vitamins, and major organ function tests.",
    price: 2999,
    originalPrice: 3999,
    collectionChargeNote: "Additional phlebotomy charges depend on location",
    testCount: 11,
    parameterCount: 86,
    reportTimeframe: "Typically 24–48 hrs (lab dependent)",
    fastingRequired: true,
    fastingInfo: "10–12 hours overnight fasting required",
    preparationInstructions: [
      "Fast overnight for 10–12 hours prior to sample collection.",
      "Stay well hydrated with plain water for smoother blood collection.",
      "Avoid alcohol and vigorous workouts 24 hours before the appointment.",
    ],
    homeCollectionAvailable: true,
    homeCollectionLabel: "Home collection available where offered",
    iconKey: "heartHandshake",
    includedTestGroups: [
      {
        category: "Blood & Haematology",
        tests: [
          {
            name: "Complete Blood Count (CBC)",
            description: "Screens RBCs, WBCs, haemoglobin, and platelets.",
          },
          {
            name: "Iron & Ferritin Profile",
            description: "Evaluates circulating iron and stored ferritin reserves.",
          },
        ],
      },
      {
        category: "Heart Health",
        tests: [
          {
            name: "Lipid Profile",
            description: "Total cholesterol, LDL, HDL, and triglycerides.",
          },
          {
            name: "hs-CRP (High-Sensitivity C-Reactive Protein)",
            description: "Inflammatory marker evaluated alongside lipid risk.",
          },
        ],
      },
      {
        category: "Diabetes Screening",
        tests: [
          {
            name: "Fasting Blood Sugar (FBS)",
            description: "Fasting plasma glucose assessment.",
          },
          {
            name: "HbA1c",
            description: "Long-term 3-month blood sugar average.",
          },
        ],
      },
      {
        category: "Liver & Kidney Health",
        tests: [
          {
            name: "Liver Function Test (LFT)",
            description: "Checks hepatic enzymes, bilirubin, and total protein.",
          },
          {
            name: "Kidney Function Test (KFT)",
            description: "Measures urea, creatinine, uric acid, and electrolytes.",
          },
        ],
      },
      {
        category: "Thyroid Health",
        tests: [
          {
            name: "Thyroid Profile (T3, T4, TSH)",
            description: "Evaluates thyroid hormone regulation.",
          },
        ],
      },
      {
        category: "Vitamins & Nutrition",
        tests: [
          {
            name: "Vitamin D (25-OH)",
            description: "Measures vitamin D levels for bone and immune wellness.",
          },
          {
            name: "Vitamin B12",
            description: "Evaluates vitamin B12 sufficiency.",
          },
        ],
      },
    ],
  },
  {
    id: "womens-wellness",
    slug: "womens-wellness-package",
    name: "Women's Wellness Package",
    primaryCategory: "Women's Health",
    categories: [
      "Women's Health",
      "Thyroid Profile",
      "Vitamin & Nutrition",
      "Basic Health Checkup",
    ],
    shortDescription:
      "Tailored screening for women focusing on iron stores, thyroid balance, bone nutrition, and core metabolic health.",
    price: 1499,
    originalPrice: 2099,
    collectionChargeNote: "Collection charges vary by partner lab & pincode",
    testCount: 8,
    parameterCount: 54,
    reportTimeframe: "Typically 24–48 hrs (lab dependent)",
    fastingRequired: true,
    fastingInfo: "8–10 hours overnight fasting recommended",
    preparationInstructions: [
      "Overnight fasting of 8–10 hours recommended for accurate glucose and lipid results.",
      "Drink plenty of plain water prior to morning sample collection.",
      "Discuss any hormone or iron supplementation with your doctor when reviewing reports.",
    ],
    homeCollectionAvailable: true,
    homeCollectionLabel: "Home collection available where offered",
    iconKey: "sun",
    includedTestGroups: [
      {
        category: "Blood & Haematology",
        tests: [
          {
            name: "Complete Blood Count (CBC)",
            description: "Screens for anaemia, haemoglobin, and blood cell counts.",
          },
          {
            name: "Serum Ferritin & Iron Studies",
            description: "Assesses iron storage levels critical for energy and haemoglobin.",
          },
        ],
      },
      {
        category: "Thyroid Health",
        tests: [
          {
            name: "Thyroid Profile (T3, T4, TSH)",
            description: "Comprehensive thyroid screening commonly checked for women's health.",
          },
        ],
      },
      {
        category: "Vitamins & Nutrition",
        tests: [
          {
            name: "Vitamin D (25-OH)",
            description: "Measures vitamin D essential for bone strength.",
          },
          {
            name: "Vitamin B12 & Calcium",
            description: "Screens B12 and serum calcium levels.",
          },
        ],
      },
      {
        category: "Diabetes Screening",
        tests: [
          {
            name: "Fasting Blood Sugar (FBS)",
            description: "Baseline fasting glucose test.",
          },
        ],
      },
      {
        category: "Liver & Kidney Health",
        tests: [
          {
            name: "Liver Function Test (LFT)",
            description: "Screens core hepatic enzymes and protein markers.",
          },
          {
            name: "Kidney Function Test (KFT)",
            description: "Evaluates renal filtration markers and uric acid.",
          },
        ],
      },
    ],
  },
  {
    id: "mens-health-screening",
    slug: "mens-health-screening-package",
    name: "Men's Health Screening Package",
    primaryCategory: "Men's Health",
    categories: [
      "Men's Health",
      "Heart Health",
      "Diabetes Screening",
      "Thyroid Profile",
    ],
    shortDescription:
      "Focused preventive checkup for men covering cardiovascular lipids, diabetes markers, liver, kidney, and thyroid health.",
    price: 1599,
    originalPrice: 2199,
    collectionChargeNote: "Lab-specific collection charges displayed at booking",
    testCount: 8,
    parameterCount: 58,
    reportTimeframe: "Typically 24–48 hrs (lab dependent)",
    fastingRequired: true,
    fastingInfo: "10–12 hours overnight fasting required",
    preparationInstructions: [
      "Fast for 10–12 hours prior to the morning blood draw.",
      "Avoid alcohol and heavy fatty foods for 24 hours beforehand.",
      "Stay hydrated with plain water only during the fasting window.",
    ],
    homeCollectionAvailable: true,
    homeCollectionLabel: "Home collection available in select pincodes",
    iconKey: "userCheck",
    includedTestGroups: [
      {
        category: "Heart Health",
        tests: [
          {
            name: "Lipid Profile",
            description: "Evaluates total cholesterol, LDL, HDL, and triglycerides.",
          },
        ],
      },
      {
        category: "Diabetes Screening",
        tests: [
          {
            name: "Fasting Blood Sugar (FBS)",
            description: "Measures baseline blood glucose.",
          },
          {
            name: "HbA1c",
            description: "Tracks 3-month average glycaemic control.",
          },
        ],
      },
      {
        category: "Blood & Haematology",
        tests: [
          {
            name: "Complete Blood Count (CBC)",
            description: "Full cellular blood profile.",
          },
        ],
      },
      {
        category: "Liver & Kidney Health",
        tests: [
          {
            name: "Liver Function Test (LFT)",
            description: "Screens liver enzymes, bilirubin, and serum proteins.",
          },
          {
            name: "Kidney Function Test (KFT) & Uric Acid",
            description: "Assesses kidney markers and serum uric acid levels.",
          },
        ],
      },
      {
        category: "Thyroid Health",
        tests: [
          {
            name: "Thyroid Profile (T3, T4, TSH)",
            description: "Evaluates thyroid function.",
          },
        ],
      },
      {
        category: "Vitamins & Nutrition",
        tests: [
          {
            name: "Vitamin D & Vitamin B12",
            description: "Checks key energy and bone nutrition markers.",
          },
        ],
      },
    ],
  },
  {
    id: "diabetes-care",
    slug: "diabetes-care-package",
    name: "Diabetes Care Package",
    primaryCategory: "Diabetes Screening",
    categories: ["Diabetes Screening", "Heart Health", "Basic Health Checkup"],
    shortDescription:
      "Targeted glucose monitoring bundle combining HbA1c, fasting sugar, lipid profile, and kidney screening.",
    price: 899,
    collectionChargeNote: "Home collection fee (if any) shown before booking",
    testCount: 5,
    parameterCount: 34,
    reportTimeframe: "Typically 24 hrs (lab dependent)",
    fastingRequired: true,
    fastingInfo: "8–10 hours overnight fasting required",
    preparationInstructions: [
      "Fast for 8–10 hours overnight before the fasting blood sample.",
      "Do not take morning diabetes medication until after the fasting blood draw unless directed by your doctor.",
      "Bring or record recent home glucometer readings for your clinician.",
    ],
    homeCollectionAvailable: true,
    homeCollectionLabel: "Home collection available where offered",
    iconKey: "droplets",
    includedTestGroups: [
      {
        category: "Diabetes Screening",
        tests: [
          {
            name: "Fasting Blood Sugar (FBS)",
            description: "Measures fasting blood glucose level.",
          },
          {
            name: "HbA1c (Glycated Haemoglobin)",
            description: "Evaluates 3-month average blood glucose control.",
          },
        ],
      },
      {
        category: "Kidney Health",
        tests: [
          {
            name: "Kidney Function Test (KFT)",
            description: "Monitors creatinine and urea alongside diabetes management.",
          },
          {
            name: "Urine Microalbumin / Routine",
            description: "Screens early kidney protein markers where offered by the lab.",
          },
        ],
      },
      {
        category: "Heart Health",
        tests: [
          {
            name: "Lipid Profile",
            description: "Checks cholesterol and triglyceride levels.",
          },
        ],
      },
    ],
  },
  {
    id: "senior-citizen-health",
    slug: "senior-citizen-health-package",
    name: "Senior Citizen Health Package",
    primaryCategory: "Senior Citizen Packages",
    categories: [
      "Senior Citizen Packages",
      "Full Body Checkup",
      "Heart Health",
      "Diabetes Screening",
      "Thyroid Profile",
      "Vitamin & Nutrition",
    ],
    shortDescription:
      "Comprehensive age-appropriate screening for cardiac, metabolic, bone, kidney, and nutritional health with home collection priority.",
    price: 2499,
    originalPrice: 3499,
    collectionChargeNote: "Home sample collection availability depends on pincode",
    testCount: 10,
    parameterCount: 74,
    reportTimeframe: "Typically 24–48 hrs (lab dependent)",
    fastingRequired: true,
    fastingInfo: "10–12 hours overnight fasting recommended",
    preparationInstructions: [
      "Schedule an early morning slot so fasting duration stays comfortable.",
      "Continue essential morning blood pressure or heart medications with a sip of plain water unless advised otherwise by your physician.",
      "Keep a list of ongoing prescriptions ready for your doctor consultation.",
    ],
    homeCollectionAvailable: true,
    homeCollectionLabel: "Home sample collection available in select areas",
    iconKey: "heart",
    includedTestGroups: [
      {
        category: "Blood & Haematology",
        tests: [
          {
            name: "Complete Blood Count (CBC)",
            description: "Screens haemoglobin, white blood cells, and platelets.",
          },
          {
            name: "ESR",
            description: "General inflammation marker interpreted by your physician.",
          },
        ],
      },
      {
        category: "Heart Health",
        tests: [
          {
            name: "Lipid Profile",
            description: "Full cholesterol and triglyceride assessment.",
          },
        ],
      },
      {
        category: "Diabetes Screening",
        tests: [
          {
            name: "Fasting Blood Sugar (FBS)",
            description: "Measures fasting blood glucose.",
          },
          {
            name: "HbA1c",
            description: "Three-month average blood sugar level.",
          },
        ],
      },
      {
        category: "Liver & Kidney Health",
        tests: [
          {
            name: "Liver Function Test (LFT)",
            description: "Checks liver enzymes, bilirubin, and proteins.",
          },
          {
            name: "Kidney Function Test (KFT) & Electrolytes",
            description: "Evaluates renal health and sodium/potassium balance.",
          },
        ],
      },
      {
        category: "Thyroid Health",
        tests: [
          {
            name: "Thyroid Profile (T3, T4, TSH)",
            description: "Screens thyroid function.",
          },
        ],
      },
      {
        category: "Vitamins & Nutrition",
        tests: [
          {
            name: "Vitamin D (25-OH) & Calcium",
            description: "Assesses bone health and vitamin D levels.",
          },
          {
            name: "Vitamin B12",
            description: "Checks B12 levels supporting nerve and blood health.",
          },
        ],
      },
    ],
  },
];

export interface WhyChooseItem {
  title: string;
  description: string;
  iconName:
    | "calendarCheck"
    | "building2"
    | "receiptIndianRupee"
    | "home"
    | "fileText"
    | "shieldCheck";
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: "Convenient Online Booking",
    description:
      "Browse checkup packages, review inclusions, and confirm your test slot online in minutes.",
    iconName: "calendarCheck",
  },
  {
    title: "Partner Laboratory Network",
    description:
      "Tests are processed and reports are issued by independent third-party partner laboratories.",
    iconName: "building2",
  },
  {
    title: "Transparent Pricing",
    description:
      "See package prices, test inclusions, and applicable collection charges clearly before booking.",
    iconName: "receiptIndianRupee",
  },
  {
    title: "Home Sample Collection Where Available",
    description:
      "Check pincode availability for trained phlebotomist home sample collection or lab visit options.",
    iconName: "home",
  },
  {
    title: "Digital Medical Reports",
    description:
      "Track booking progress and access digital reports once issued by the processing laboratory.",
    iconName: "fileText",
  },
  {
    title: "Secure Online Payments",
    description:
      "Encrypted online checkout with clear booking confirmation and order tracking.",
    iconName: "shieldCheck",
  },
];

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  iconName: "search" | "mapPin" | "calendarCheck" | "fileCheck";
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: "01",
    title: "Explore Packages",
    description: "Find packages and review their included tests.",
    iconName: "search",
  },
  {
    step: "02",
    title: "Check Availability",
    description:
      "Enter your pincode and review available laboratory and collection options.",
    iconName: "mapPin",
  },
  {
    step: "03",
    title: "Book Your Test",
    description: "Select an available laboratory and confirm your booking.",
    iconName: "calendarCheck",
  },
  {
    step: "04",
    title: "Receive Your Reports",
    description:
      "Track your booking and access reports when the laboratory makes them available.",
    iconName: "fileCheck",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const HEALTH_PACKAGES_FAQ: FAQItem[] = [
  {
    question: "What is included in a health checkup package?",
    answer:
      "Each health checkup package groups commonly requested diagnostic tests—such as Complete Blood Count (CBC), Liver Function Test (LFT), Kidney Function Test (KFT), Lipid Profile, Diabetes screening (FBS / HbA1c), Thyroid Profile, or Vitamin levels. You can click 'View All Included Tests' on any package card to inspect the exact tests listed for that package.",
  },
  {
    question: "How do I choose a health test package?",
    answer:
      "Consider your age, routine preventive goals, and any specific advice from your physician. You can filter packages by category (such as Basic, Full Body, Diabetes, Thyroid, Men's, Women's, or Senior Citizen) and use the comparison table to evaluate up to three packages side by side. Consult your doctor before selecting tests for medical conditions.",
  },
  {
    question: "Can I book a health package online?",
    answer:
      "Yes. Once you check availability for your pincode and select a package, you can submit your booking online through the Packages Page Design platform and track status updates.",
  },
  {
    question: "Is home sample collection available?",
    answer:
      "Home sample collection is coordinated through partner laboratories and trained collection personnel where available in your pincode. Exact slot availability and any applicable collection charges are shown during lab selection.",
  },
  {
    question: "Do I need to fast before my blood test?",
    answer:
      "Many preventive packages—especially those containing Fasting Blood Sugar or a Lipid Profile—require 8 to 12 hours of overnight fasting (plain water is generally permitted). Fasting requirements and preparation instructions are displayed on each package card and inside its test details.",
  },
  {
    question: "How long does it take to receive test reports?",
    answer:
      "Report turnaround times vary depending on the tests included and the processing partner laboratory. Most routine blood panels are typically made available digitally within 24 to 48 hours after sample collection.",
  },
  {
    question: "Can I compare multiple health packages?",
    answer:
      "Yes. Click 'Compare Package' on up to three package cards to compare their pricing, test counts, included test categories, fasting needs, home collection availability, and report timeframes side by side.",
  },
  {
    question: "Do package prices vary by location?",
    answer:
      "Yes. Because Packages Page Design connects users with independent partner laboratories across regions, package availability, exact test inclusions, prices, collection charges, and home collection options can vary by pincode and selected laboratory.",
  },
  {
    question: "Who provides and interprets my laboratory reports?",
    answer:
      "All diagnostic tests are performed and reports are issued directly by the respective independent partner laboratories. Packages Page Design is a technology coordination platform and does not diagnose conditions or interpret reports—please consult a qualified doctor to review your results.",
  },
];

export const PLATFORM_DISCLAIMER = {
  heading: "Your Health Decisions Deserve Clarity.",
  primary:
    "Packages Page Design is a technology platform that connects users with laboratory services. Tests are performed and reports are issued by partner laboratories. We do not diagnose conditions or recommend tests. Consult your doctor to decide which tests are appropriate for you.",
  secondary:
    "Package availability, test inclusions, prices, collection charges, and home collection options can vary by location and laboratory. Demonstration package details are shown here until live partner laboratory inventory is connected.",
};

