export type BodyTestCategory =
  | "All Tests"
  | "Hormones"
  | "Organ Function"
  | "Health Screening"
  | "Wellness";

export const BODY_TEST_CATEGORIES: readonly BodyTestCategory[] = [
  "All Tests",
  "Hormones",
  "Organ Function",
  "Health Screening",
  "Wellness",
] as const;

export type OrganId =
  | "brain"
  | "lungs"
  | "liver"
  | "kidneys"
  | "intestines"
  | "blood"
  | "thyroid"
  | "heart"
  | "stomach"
  | "pancreas"
  | "reproduction";

export interface BodyOrganTest {
  id: OrganId;
  step: string;
  organ: string;
  testTitle: string;
  description: string;
  biomarkers: string[];
  categories: Exclude<BodyTestCategory, "All Tests">[];
  side: "left" | "right";
  /** Anchor point in 452 x 680 image space matching public/images/human-body-anatomy.png */
  svgAnchor: [number, number];
  /** Elbow X offset on the desktop 1000 x 960 virtual stage */
  elbowX: number;
  /** Card top Y on the desktop 1000 x 960 virtual stage */
  cardTop: number;
  /** Subtle organ tint used for SVG highlight & active badge */
  accentColor: string;
  /** Keyword passed to package search when user clicks Explore Packages */
  packageSearchQuery: string;
}

export const BODY_STAGE_DIMS = {
  DW: 1000,
  H: 960,
  bodyLeft: 274,
  bodyTop: 175,
  bodyWidth: 452,
  bodyHeight: 680,
  leftCardX: 34,
  rightCardX: 738,
  cardWidth: 228,
  cardHeight: 72,
} as const;

export const BODY_ORGAN_TESTS: BodyOrganTest[] = [
  {
    id: "brain",
    step: "01",
    organ: "Brain",
    testTitle: "Neurological Health",
    description:
      "Evaluates essential nerve-supporting vitamins and metabolic markers linked to focus, energy, and neurological balance.",
    biomarkers: ["Vitamin B12", "Homocysteine", "Folate", "Magnesium"],
    categories: ["Organ Function", "Wellness"],
    side: "left",
    svgAnchor: [216, 27],
    elbowX: 306,
    cardTop: 194,
    accentColor: "#F9A8D4",
    packageSearchQuery: "Vitamin",
  },
  {
    id: "lungs",
    step: "02",
    organ: "Lungs",
    testTitle: "Lung Function Test",
    description:
      "Screens respiratory wellness, systemic inflammation, and allergy sensitivity markers that affect breathing capacity.",
    biomarkers: ["Total IgE", "CBC", "ESR", "CRP"],
    categories: ["Organ Function", "Health Screening"],
    side: "left",
    svgAnchor: [200, 176],
    elbowX: 318,
    cardTop: 282,
    accentColor: "#7DD3FC",
    packageSearchQuery: "Full Body",
  },
  {
    id: "liver",
    step: "03",
    organ: "Liver",
    testTitle: "Liver Function Test",
    description:
      "Measures key hepatic enzymes, proteins, and bilirubin to assess detoxification, bile flow, and metabolic health.",
    biomarkers: ["SGOT (AST)", "SGPT (ALT)", "Bilirubin", "Albumin"],
    categories: ["Organ Function", "Health Screening"],
    side: "left",
    svgAnchor: [205, 231],
    elbowX: 304,
    cardTop: 372,
    accentColor: "#6EE7B7",
    packageSearchQuery: "Liver",
  },
  {
    id: "kidneys",
    step: "04",
    organ: "Kidneys",
    testTitle: "Kidney Function Test",
    description:
      "Checks renal filtration efficiency, waste clearance, and electrolyte balance through blood and kidney markers.",
    biomarkers: ["Creatinine", "BUN / Urea", "Uric Acid", "eGFR"],
    categories: ["Organ Function", "Health Screening"],
    side: "left",
    svgAnchor: [200, 277],
    elbowX: 318,
    cardTop: 458,
    accentColor: "#C4B5FD",
    packageSearchQuery: "Kidney",
  },
  {
    id: "intestines",
    step: "05",
    organ: "Intestines",
    testTitle: "Digestive Health Test",
    description:
      "Assesses nutrient absorption, gut inflammation, and digestive enzyme balance for everyday gastrointestinal wellness.",
    biomarkers: ["Iron Studies", "Vitamin D", "Amylase", "Stool Routine"],
    categories: ["Organ Function", "Wellness"],
    side: "left",
    svgAnchor: [214, 323],
    elbowX: 304,
    cardTop: 546,
    accentColor: "#FDA4AF",
    packageSearchQuery: "Nutrition",
  },
  {
    id: "blood",
    step: "06",
    organ: "Blood",
    testTitle: "Complete Blood Count",
    description:
      "Foundational hematology screening that evaluates oxygen-carrying red cells, immune white cells, and platelets.",
    biomarkers: ["Hemoglobin", "RBC & WBC", "Platelets", "ESR"],
    categories: ["Health Screening", "Wellness"],
    side: "left",
    svgAnchor: [191, 481],
    elbowX: 318,
    cardTop: 634,
    accentColor: "#FB7185",
    packageSearchQuery: "Basic",
  },
  {
    id: "thyroid",
    step: "07",
    organ: "Thyroid",
    testTitle: "Thyroid Function Test",
    description:
      "Checks how well your thyroid is working and helps detect hormonal imbalances early.",
    biomarkers: ["TSH", "T3", "T4"],
    categories: ["Hormones", "Wellness"],
    side: "right",
    svgAnchor: [235, 101],
    elbowX: 688,
    cardTop: 218,
    accentColor: "#FCD34D",
    packageSearchQuery: "Thyroid",
  },
  {
    id: "heart",
    step: "08",
    organ: "Heart",
    testTitle: "Heart Health Check",
    description:
      "Evaluates cholesterol ratios, triglycerides, and cardiac risk indicators to support proactive cardiovascular care.",
    biomarkers: ["Lipid Profile", "LDL / HDL", "Triglycerides", "hs-CRP"],
    categories: ["Organ Function", "Health Screening"],
    side: "right",
    svgAnchor: [240, 185],
    elbowX: 678,
    cardTop: 314,
    accentColor: "#F87171",
    packageSearchQuery: "Heart",
  },
  {
    id: "stomach",
    step: "09",
    organ: "Stomach",
    testTitle: "Stomach Health Test",
    description:
      "Screens upper digestive enzymes and vitamin absorption markers connected to gastric comfort and metabolism.",
    biomarkers: ["Amylase", "Lipase", "Vitamin B12", "CBC"],
    categories: ["Organ Function", "Wellness"],
    side: "right",
    svgAnchor: [249, 236],
    elbowX: 692,
    cardTop: 410,
    accentColor: "#FDBA74",
    packageSearchQuery: "Basic",
  },
  {
    id: "pancreas",
    step: "10",
    organ: "Pancreas",
    testTitle: "Diabetes Check",
    description:
      "Monitors insulin response and 3-month average blood glucose levels to spot glycemic shifts early.",
    biomarkers: ["HbA1c", "Fasting Glucose", "Fasting Insulin", "Lipase"],
    categories: ["Hormones", "Health Screening"],
    side: "right",
    svgAnchor: [234, 269],
    elbowX: 676,
    cardTop: 506,
    accentColor: "#5EEAD4",
    packageSearchQuery: "Diabetes",
  },
  {
    id: "reproduction",
    step: "11",
    organ: "Reproduction",
    testTitle: "Reproductive & Hormone Health",
    description:
      "Supports early detection of endocrine shifts and reproductive wellness markers for men and women.",
    biomarkers: ["FSH & LH", "Prolactin", "Estradiol / Testosterone"],
    categories: ["Hormones", "Wellness"],
    side: "right",
    svgAnchor: [231, 360],
    elbowX: 688,
    cardTop: 602,
    accentColor: "#A5B4FC",
    packageSearchQuery: "Women",
  },
];
