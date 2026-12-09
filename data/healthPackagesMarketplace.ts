import {
  HEALTH_PACKAGES,
  type HealthPackage,
  type PackageCategory,
} from "./healthPackages";

export const MARKETPLACE_CATEGORIES = [
  "All Packages",
  "Basic Health Checkups",
  "Full Body Checkups",
  "Advanced Health Packages",
  "Men's Health",
  "Women's Health",
  "Fitness & Wellness",
  "Senior Citizen Packages",
  "Diabetes & Sugar",
  "Thyroid & Hormonal Tests",
  "Vitamins & Nutrition",
  "Individual Blood Tests",
] as const;

export type MarketplaceCategory = (typeof MARKETPLACE_CATEGORIES)[number];
export type SpecificMarketplaceCategory = Exclude<
  MarketplaceCategory,
  "All Packages"
>;

export interface MarketplacePackage
  extends Omit<HealthPackage, "primaryCategory" | "categories"> {
  primaryCategory: SpecificMarketplaceCategory;
  categories: SpecificMarketplaceCategory[];
  kind: "package" | "individual-test";
  labName: string;
}

const CATEGORY_MAP: Record<PackageCategory, MarketplaceCategory> = {
  "All Packages": "All Packages",
  "Basic Health Checkup": "Basic Health Checkups",
  "Full Body Checkup": "Full Body Checkups",
  "Advanced Health Checkup": "Advanced Health Packages",
  "Men's Health": "Men's Health",
  "Women's Health": "Women's Health",
  "Diabetes Screening": "Diabetes & Sugar",
  "Heart Health": "Fitness & Wellness",
  "Thyroid Profile": "Thyroid & Hormonal Tests",
  "Vitamin & Nutrition": "Vitamins & Nutrition",
  "Senior Citizen Packages": "Senior Citizen Packages",
};

const BASE_MARKETPLACE_PACKAGES: MarketplacePackage[] = HEALTH_PACKAGES.map(
  (pkg) => ({
    ...pkg,
    primaryCategory: CATEGORY_MAP[pkg.primaryCategory] as SpecificMarketplaceCategory,
    categories: Array.from(
      new Set(
        pkg.categories.map(
          (cat) => CATEGORY_MAP[cat] as SpecificMarketplaceCategory
        )
      )
    ),
    kind: "package" as const,
    labName: "Partner Diagnostic Network (Assigned by Pincode)",
  })
);

const ADDITIONAL_MARKETPLACE_ITEMS: MarketplacePackage[] = [
  {
    id: "active-fitness-wellness",
    slug: "active-fitness-wellness-panel",
    name: "Active Fitness & Wellness Panel",
    primaryCategory: "Fitness & Wellness",
    categories: [
      "Fitness & Wellness",
      "Vitamins & Nutrition",
      "Basic Health Checkups",
    ],
    kind: "package",
    shortDescription:
      "Preventive wellness screening focused on energy metabolism, muscle recovery markers, iron stores, and vitamin sufficiency.",
    price: 1399,
    originalPrice: 1899,
    collectionChargeNote: "Collection charges may vary by pincode & partner lab",
    testCount: 6,
    parameterCount: 46,
    reportTimeframe: "Typically 24–36 hrs (lab dependent)",
    fastingRequired: true,
    fastingInfo: "8–10 hours overnight fasting recommended",
    preparationInstructions: [
      "Avoid high-intensity workouts for 24 hours prior to blood collection.",
      "Fast overnight for 8–10 hours; plain water is permitted.",
      "Share any ongoing sports supplements with your doctor when reviewing reports.",
    ],
    homeCollectionAvailable: true,
    homeCollectionLabel: "Home collection available in select pincodes",
    labName: "Partner Diagnostic Network (Assigned by Pincode)",
    iconKey: "activity",
    includedTestGroups: [
      {
        category: "Blood & Iron",
        tests: [
          {
            name: "Complete Blood Count (CBC)",
            description:
              "Measures oxygen-carrying haemoglobin, red cells, white cells, and platelets.",
          },
          {
            name: "Serum Iron & Ferritin",
            description:
              "Assesses circulating iron and stored ferritin levels linked to endurance.",
          },
        ],
      },
      {
        category: "Metabolic & Organ",
        tests: [
          {
            name: "Liver Function Test (LFT)",
            description:
              "Screens liver enzymes and serum proteins.",
          },
          {
            name: "Kidney Function Test (KFT) & Electrolytes",
            description:
              "Checks creatinine, urea, sodium, and potassium balance.",
          },
        ],
      },
      {
        category: "Vitamins & Nutrition",
        tests: [
          {
            name: "Vitamin D (25-OH)",
            description: "Evaluates bone and musculoskeletal vitamin D levels.",
          },
          {
            name: "Vitamin B12",
            description: "Supports nerve function and cellular energy screening.",
          },
        ],
      },
    ],
  },
  {
    id: "thyroid-profile-individual",
    slug: "thyroid-profile-t3-t4-tsh",
    name: "Thyroid Profile (T3, T4, TSH)",
    primaryCategory: "Individual Blood Tests",
    categories: ["Individual Blood Tests", "Thyroid & Hormonal Tests"],
    kind: "individual-test",
    shortDescription:
      "Standalone thyroid hormone panel measuring Total T3, Total T4, and Thyroid Stimulating Hormone (TSH).",
    price: 399,
    collectionChargeNote: "Home collection fee (if applicable) shown at booking",
    testCount: 3,
    parameterCount: 3,
    reportTimeframe: "Typically 12–24 hrs (lab dependent)",
    fastingRequired: false,
    fastingInfo: "No fasting required; morning collection preferred if repeating",
    preparationInstructions: [
      "No fasting is required unless advised alongside other blood tests.",
      "If taking thyroid medication, ask your physician whether to sample before your daily dose.",
    ],
    homeCollectionAvailable: true,
    homeCollectionLabel: "Home collection available in select pincodes",
    labName: "Partner Diagnostic Network (Assigned by Pincode)",
    iconKey: "sparkles",
    includedTestGroups: [
      {
        category: "Thyroid Hormones",
        tests: [
          {
            name: "Triiodothyronine (T3)",
            description: "Measures circulating T3 thyroid hormone.",
          },
          {
            name: "Thyroxine (T4)",
            description: "Measures circulating T4 thyroid hormone.",
          },
          {
            name: "Thyroid Stimulating Hormone (TSH)",
            description: "Primary pituitary signal regulating thyroid activity.",
          },
        ],
      },
    ],
  },
  {
    id: "hba1c-individual",
    slug: "hba1c-glycated-haemoglobin-test",
    name: "HbA1c (Glycated Haemoglobin)",
    primaryCategory: "Individual Blood Tests",
    categories: ["Individual Blood Tests", "Diabetes & Sugar"],
    kind: "individual-test",
    shortDescription:
      "Individual blood test evaluating average blood glucose levels over the past 2 to 3 months without fasting.",
    price: 449,
    collectionChargeNote: "Collection charges depend on pincode & selected lab",
    testCount: 2,
    parameterCount: 2,
    reportTimeframe: "Typically 12–24 hrs (lab dependent)",
    fastingRequired: false,
    fastingInfo: "No fasting required for standalone HbA1c",
    preparationInstructions: [
      "Can be taken at any time of day; fasting is not required.",
      "Continue prescribed medications unless instructed otherwise by your doctor.",
    ],
    homeCollectionAvailable: true,
    homeCollectionLabel: "Home collection available in select pincodes",
    labName: "Partner Diagnostic Network (Assigned by Pincode)",
    iconKey: "droplets",
    includedTestGroups: [
      {
        category: "Glycaemic Control",
        tests: [
          {
            name: "HbA1c (HPLC Method)",
            description:
              "Measures percentage of glycated haemoglobin reflecting 8–12 week glucose average.",
          },
          {
            name: "Estimated Average Glucose (eAG)",
            description:
              "Calculated average blood sugar derived from the HbA1c reading.",
          },
        ],
      },
    ],
  },
  {
    id: "vitamin-d-b12-individual",
    slug: "vitamin-d-b12-combo-test",
    name: "Vitamin D & Vitamin B12 Screen",
    primaryCategory: "Individual Blood Tests",
    categories: ["Individual Blood Tests", "Vitamins & Nutrition"],
    kind: "individual-test",
    shortDescription:
      "Focused nutritional blood test checking Vitamin D (25-OH) and Vitamin B12 levels.",
    price: 849,
    collectionChargeNote: "Lab-specific collection rules apply",
    testCount: 2,
    parameterCount: 2,
    reportTimeframe: "Typically 24 hrs (lab dependent)",
    fastingRequired: false,
    fastingInfo: "No fasting strictly required",
    preparationInstructions: [
      "Inform your doctor or lab if you are currently taking high-dose biotin or vitamin supplements.",
    ],
    homeCollectionAvailable: false,
    homeCollectionLabel: "Partner lab visit (home collection varies by lab)",
    labName: "Partner Diagnostic Network (Assigned by Pincode)",
    iconKey: "sun",
    includedTestGroups: [
      {
        category: "Vitamins & Micronutrients",
        tests: [
          {
            name: "Vitamin D (25-Hydroxy)",
            description: "Assesses vitamin D stores for bone and immune health.",
          },
          {
            name: "Vitamin B12 (Cyanocobalamin)",
            description:
              "Evaluates vitamin B12 status supporting nerve and red blood cell production.",
          },
        ],
      },
    ],
  },
];

export const MARKETPLACE_PACKAGES: MarketplacePackage[] = [
  ...BASE_MARKETPLACE_PACKAGES,
  ...ADDITIONAL_MARKETPLACE_ITEMS,
];

/**
 * Only return categories that have configured package/test data.
 */
export const AVAILABLE_MARKETPLACE_CATEGORIES: MarketplaceCategory[] =
  MARKETPLACE_CATEGORIES.filter((cat) => {
    if (cat === "All Packages") return true;
    return MARKETPLACE_PACKAGES.some((pkg) => pkg.categories.includes(cat));
  });

export interface PincodeServiceArea {
  pincode: string;
  city: string;
  state: string;
  partnerLabLabel: string;
  homeCollectionSupported: boolean;
  labVisitSupported: boolean;
  availablePackageIds: string[];
  note: string;
}

/**
 * Sample demonstration pincode coverage directory.
 * Unlisted pincodes honestly report that live inventory is not yet connected
 * rather than falsely claiming universal availability.
 */
export const DEMO_PINCODE_DIRECTORY: Record<string, PincodeServiceArea> = {
  "110001": {
    pincode: "110001",
    city: "New Delhi",
    state: "Delhi",
    partnerLabLabel: "Central Delhi Partner Lab Network (Demo)",
    homeCollectionSupported: true,
    labVisitSupported: true,
    availablePackageIds: MARKETPLACE_PACKAGES.map((p) => p.id),
    note: "Demo coverage: home sample collection is supported for eligible packages in this pincode.",
  },
  "122001": {
    pincode: "122001",
    city: "Gurugram",
    state: "Haryana",
    partnerLabLabel: "Gurugram Partner Lab Network (Demo)",
    homeCollectionSupported: true,
    labVisitSupported: true,
    availablePackageIds: [
      "essential-health",
      "advanced-health",
      "comprehensive-health",
      "womens-wellness",
      "mens-health-screening",
      "diabetes-care",
      "active-fitness-wellness",
      "thyroid-profile-individual",
      "hba1c-individual",
    ],
    note: "Demo coverage: morning home collection slots and partner lab visits are configured.",
  },
  "400001": {
    pincode: "400001",
    city: "Mumbai",
    state: "Maharashtra",
    partnerLabLabel: "South Mumbai Partner Lab Network (Demo)",
    homeCollectionSupported: true,
    labVisitSupported: true,
    availablePackageIds: MARKETPLACE_PACKAGES.map((p) => p.id),
    note: "Demo coverage: home sample collection is shown only for packages that support it.",
  },
  "560001": {
    pincode: "560001",
    city: "Bengaluru",
    state: "Karnataka",
    partnerLabLabel: "Bengaluru Central Partner Lab Network (Demo)",
    homeCollectionSupported: true,
    labVisitSupported: true,
    availablePackageIds: [
      "essential-health",
      "advanced-health",
      "complete-body-wellness",
      "womens-wellness",
      "mens-health-screening",
      "diabetes-care",
      "senior-citizen-health",
      "active-fitness-wellness",
      "thyroid-profile-individual",
      "hba1c-individual",
      "vitamin-d-b12-individual",
    ],
    note: "Demo coverage: partner lab and home collection availability varies per package.",
  },
  "302001": {
    pincode: "302001",
    city: "Jaipur",
    state: "Rajasthan",
    partnerLabLabel: "Jaipur Partner Collection Centre (Demo)",
    homeCollectionSupported: false,
    labVisitSupported: true,
    availablePackageIds: [
      "essential-health",
      "advanced-health",
      "diabetes-care",
      "thyroid-profile-individual",
      "hba1c-individual",
    ],
    note: "Demo coverage: partner lab visit only in this pincode; home collection is not offered here.",
  },
};

export interface MarketplaceFAQItem {
  question: string;
  answer: string;
}

export const MARKETPLACE_FAQS: MarketplaceFAQItem[] = [
  {
    question: "What is included in a full body health checkup?",
    answer:
      "A full body checkup generally groups foundational blood and organ panels—such as Complete Blood Count (CBC), Liver Function Test (LFT), Kidney Function Test (KFT), Lipid Profile, Fasting Blood Sugar (FBS), HbA1c, Thyroid Profile (T3, T4, TSH), and key vitamins like Vitamin D and B12. Exact inclusions vary by bundle; open View Included Tests on any card to inspect the full list.",
  },
  {
    question: "How can I book a health checkup package?",
    answer:
      "Browse or filter packages on this page, check availability for your 6-digit pincode, and select Book This Package on your preferred option. You can review your summary, choose home collection or a partner lab visit where supported, and submit your booking request.",
  },
  {
    question: "Can I compare different diagnostic packages?",
    answer:
      "Yes. Select Compare on two or three packages to inspect their indicative price, total included tests, parameter counts, preparation requirements, report delivery estimate, and collection options side by side.",
  },
  {
    question: "Is home sample collection available?",
    answer:
      "Home sample collection is available only when supported by both the selected package and a partner laboratory serving your pincode. Packages or areas without home collection support are clearly marked for partner lab visits.",
  },
  {
    question: "How can I check availability in my area?",
    answer:
      "Enter your 6-digit Indian pincode in the availability checker on this page and select Check Availability. You will see whether partner lab coverage and home collection are supported for your pincode before proceeding.",
  },
  {
    question: "How long does it take to get test reports?",
    answer:
      "Report delivery estimates depend on the individual tests included and the processing partner laboratory. Routine blood panels are typically issued digitally within 12 to 48 hours after sample collection.",
  },
  {
    question: "Do all health packages include the same tests?",
    answer:
      "No. Basic checkups cover core panels like CBC, blood sugar, liver, kidney, and thyroid essentials, while advanced, senior citizen, or gender-specific packages add markers such as HbA1c, hs-CRP, ferritin, or vitamin profiles. Always check the package details drawer before booking.",
  },
  {
    question: "Do I need to fast before a blood test?",
    answer:
      "Packages that include Fasting Blood Sugar or a Lipid Profile typically require 8 to 12 hours of overnight fasting (plain water is normally permitted). Standalone tests like Thyroid Profile or HbA1c often do not require fasting. Check the preparation instructions inside each package's details.",
  },
  {
    question: "How can I access my diagnostic report?",
    answer:
      "Once the processing partner laboratory completes analysis and releases the results, digital reports are delivered through the supported booking service and notification channels linked to your order. Please consult a qualified physician to interpret your results.",
  },
];

export const MARKETPLACE_TRUST_CAPABILITIES = [
  {
    title: "Access to diagnostic labs through a lab network",
    description:
      "The Life Savers connects you with independent partner laboratories that perform diagnostic testing and issue reports.",
  },
  {
    title: "Clear package inclusions",
    description:
      "Inspect every grouped test, parameter count, and test description before choosing a package or individual test.",
  },
  {
    title: "Transparent pricing before booking",
    description:
      "View package prices, applicable collection fee notes, and genuine discounts upfront with no surprise add-ons.",
  },
  {
    title: "Pincode-based availability",
    description:
      "Verify coverage by 6-digit pincode so you only see collection options actually supported in your area.",
  },
  {
    title: "Home sample collection where offered",
    description:
      "Home phlebotomy visits or partner laboratory visits are displayed strictly according to package and pincode support.",
  },
  {
    title: "Digital reports through supported booking services",
    description:
      "Receive digital report updates once processed and released directly by the partner diagnostic laboratory.",
  },
] as const;

export const MARKETPLACE_DISCLAIMER =
  "The Life Savers is a healthcare technology platform, not a doctor or diagnostic laboratory. Diagnostic tests are performed and reports are issued directly by partner laboratories. Always consult a qualified physician for medical advice or report interpretation. Demonstration package listings and sample pincodes are displayed until live partner laboratory inventory is connected.";
