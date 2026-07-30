/**
 * Policy Assistant Agent
 * Helps citizens understand government policies, welfare schemes, and public benefit programs in simple language.
 */

const POLICIES_DATABASE = [
  {
    id: "student-scholarships",
    scheme: "National Scholarship Portal & Higher Education Assistance",
    category: "Education & Youth",
    keywords: ["student", "scholarship", "education", "college", "school", "study", "fees", "university", "tuition", "marksheet"],
    description: "Financial assistance program designed to support students from minority, SC/ST, OBC, and economically weaker sections to pursue school and higher education without financial burden.",
    targetBeneficiaries: "Enrolled students in recognized schools, colleges, or universities from economically weaker or backward sections.",
    eligibility: [
      "Must be an enrolled student in an accredited Indian educational institution.",
      "Annual family income generally below ₹2.5 Lakh to ₹8 Lakh (depending on specific scholarship tier).",
      "Minimum required percentage in previous academic year (typically 50% or above)."
    ],
    benefits: [
      "Direct financial grant ranging from ₹5,000 to ₹50,000 per year towards tuition fees.",
      "Monthly maintenance allowance for hostellers and day scholars.",
      "Direct Benefit Transfer (DBT) straight into student's bank account."
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Recent Marksheet of Previous Class/Degree",
      "Income Certificate issued by competent authority",
      "Caste / Community Certificate (if applicable)",
      "Bank Account Passbook linked with Aadhaar",
      "Institution Fee Receipt / Admission Letter"
    ],
    howToApply: [
      "Visit the official National Scholarship Portal (scholarships.gov.in).",
      "Register as a new student and generate a Student Application ID.",
      "Fill out the online application form and upload scanned copies of required documents.",
      "Submit the application online for institutional and district verification."
    ],
    followUpQuestion: "Are you inquiring about pre-matric (school level), post-matric (college level), or merit-cum-means professional course scholarships?",
    disclaimer: "Important Guidance: Specific scholarship deadlines, income cutoffs, and quota guidelines are revised annually. Please verify active notifications on official government portals."
  },
  {
    id: "farmer-income-support",
    scheme: "PM Kisan Samman Nidhi & Crop Support Scheme",
    category: "Agriculture & Rural Development",
    keywords: ["farmer", "agriculture", "kisan", "crop", "land", "farming", "rural", "cultivator", "harvest", "drought", "fertilizer"],
    description: "A central sector scheme providing direct income support to landholding farmer families across India to help cover agricultural inputs and domestic needs.",
    targetBeneficiaries: "Small, marginal, and landholding farmer families with cultivable land holdings.",
    eligibility: [
      "Must be a landholding farmer family with land registered under their name in state revenue records.",
      "Both small/marginal and broader landholder families are eligible.",
      "Institutional landholders, active high-income tax payers, and high-level government retirees are excluded."
    ],
    benefits: [
      "Direct income support of ₹6,000 per year paid in three equal instalments of ₹2,000 every 4 months.",
      "Subsidized crop insurance under PM Fasal Bima Yojana for crop loss protection.",
      "Kisan Credit Card (KCC) access for low-interest agricultural loans."
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Landholding Ownership Papers / Land Revenue Records (7/12, Khatauni)",
      "Bank Account Details (Aadhaar Seeded)",
      "Valid Mobile Number",
      "Self-Declaration Form"
    ],
    howToApply: [
      "Self-register on the PM Kisan Farmers Corner portal (pmkisan.gov.in) or visit your local Revenue Officer (Patwari / Nodal Officer).",
      "Submit land ownership documents and Aadhaar details for e-KYC verification.",
      "Track application approval status using Aadhaar or Mobile number online."
    ],
    followUpQuestion: "Would you like information specifically on direct income grants, subsidized crop insurance, or low-interest Kisan Credit Card loans?",
    disclaimer: "Important Guidance: State-specific land record verification and mandatory e-KYC requirements apply. Always verify eligibility on official agriculture department portals."
  },
  {
    id: "senior-citizen-pension",
    scheme: "Indira Gandhi National Old Age Pension Scheme (IGNOAPS) & Atal Pension Yojana",
    category: "Senior Citizens & Social Security",
    keywords: ["senior", "senior citizen", "elderly", "pension", "old age", "retired", "aging", "60", "aged", "retirement"],
    description: "Social security pension programs ensuring financial security, dignified living, and monthly pension support for elderly citizens and unorganized sector workers.",
    targetBeneficiaries: "Senior citizens aged 60 years and above (especially BPL households) and unorganized sector workers preparing for retirement.",
    eligibility: [
      "Applicant must be 60 years of age or older.",
      "For IGNOAPS: Belonging to Below Poverty Line (BPL) household as per state guidelines.",
      "For Atal Pension Yojana: Open to all Indian citizens aged 18 to 40 with a bank account."
    ],
    benefits: [
      "Monthly pension stipend (₹500 to ₹3,000+ per month depending on age bracket and scheme tier).",
      "Higher tax exemption limits and concession on public transport & medical care.",
      "Spouse pension coverage and corpus return to nominee upon death."
    ],
    requiredDocuments: [
      "Aadhaar Card / Voter ID Card",
      "Age Proof (Birth Certificate / Voter ID / Marksheet)",
      "BPL Ration Card / Income Certificate",
      "Bank Account Passbook (Single or Joint with spouse)",
      "Passport-size Photographs"
    ],
    howToApply: [
      "For IGNOAPS: Apply through your District Social Welfare Office, Tahsildar Office, or Gram Panchayat.",
      "For Atal Pension Yojana: Visit your bank branch or access net banking to enable auto-debit contribution.",
      "Submit physical application form with age and income verification proofs."
    ],
    followUpQuestion: "Are you inquiring for a citizen already aged 60+ (for immediate monthly pension) or for voluntary retirement pension planning?",
    disclaimer: "Important Guidance: Pension amounts and BPL income criteria vary by state government contributions. Please verify details with your local Social Welfare Department."
  },
  {
    id: "healthcare-cover",
    scheme: "Ayushman Bharat – Pradhan Mantri Jan Arogya Yojana (PM-JAY)",
    category: "Healthcare & Health Insurance",
    keywords: ["health", "hospital", "medical", "treatment", "insurance", "doctor", "medicine", "surgery", "illness", "ayushman", "disease", "patient"],
    description: "The world's largest government-funded health insurance scheme offering cashless, paperless secondary and tertiary hospitalization cover to vulnerable families.",
    targetBeneficiaries: "Economically vulnerable urban and rural families identified via Socio-Economic Caste Census (SECC) data.",
    eligibility: [
      "Families listed in SECC 2011 database or holding active BPL / Ration Cards.",
      "No restriction on family size, age, or gender.",
      "Pre-existing health conditions are covered from day one."
    ],
    benefits: [
      "Cashless health cover up to ₹5 Lakh per family per year for secondary and tertiary hospitalization.",
      "Covers up to 3 days of pre-hospitalization and 15 days of post-hospitalization expenses.",
      "Includes diagnostic tests, medicine, ICU care, and surgical procedures across empanelled public and private hospitals."
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Ration Card / SECC Household ID",
      "Mobile Number linked to Aadhaar",
      "Identity proof of all family members"
    ],
    howToApply: [
      "Check eligibility on pmjay.gov.in or visit any empanelled hospital's Ayushman Mitra desk.",
      "Provide Aadhaar card or Ration card to generate your Golden Ayushman Card.",
      "Show Ayushman Card during hospital admission for cashless treatment."
    ],
    followUpQuestion: "Do you need help checking if your household is listed in the SECC eligibility database or finding nearby empanelled hospitals?",
    disclaimer: "Important Guidance: Hospital empanelment list and specific package rates are managed dynamically. Verify coverage at official PM-JAY centres."
  },
  {
    id: "housing-scheme",
    scheme: "Pradhan Mantri Awas Yojana (PMAY Urban & Gramin)",
    category: "Housing & Infrastructure",
    keywords: ["house", "home", "housing", "shelter", "rent", "construction", "pucca", "flat", "urban", "gramin", "homeless"],
    description: "National housing mission aiming to provide all-weather pucca houses with basic amenities to homeless families and households living in kutcha/dilapidated houses.",
    targetBeneficiaries: "Economically Weaker Sections (EWS), Low Income Groups (LIG), and homeless rural/urban families.",
    eligibility: [
      "The beneficiary family must not own a pucca house in any part of India in their or their family members' names.",
      "Annual household income criteria: EWS (up to ₹3 Lakh), LIG (₹3 Lakh to ₹6 Lakh).",
      "Preference given to female heads of household, SC/ST, and disabled individuals."
    ],
    benefits: [
      "Financial assistance up to ₹1.2 Lakh to ₹2.5 Lakh for house construction in rural/urban areas.",
      "Credit Linked Subsidy Scheme (CLSS) offering upfront interest subsidy on home loans.",
      "Provision of toilet, electricity connection, LPG connection, and drinking water tap."
    ],
    requiredDocuments: [
      "Aadhaar Card of all family members",
      "Proof of Address and Income Certificate",
      "Land Ownership Documents (for self-construction)",
      "Bank Account Details",
      "Affidavit affirming non-ownership of pucca house"
    ],
    howToApply: [
      "For Urban: Apply online via pmaymis.gov.in or visit nearest Common Service Centre (CSC).",
      "For Gramin: Contact Gram Panchayat / Block Development Officer (BDO) to include name in PMAY-G permanent waitlist.",
      "Track application verification by Municipal Corporation or Gram Sabha."
    ],
    followUpQuestion: "Are you interested in home construction assistance in a rural village (Gramin) or interest subsidy for an urban house (Urban)?",
    disclaimer: "Important Guidance: Beneficiary lists are verified and approved by Gram Sabhas / Urban Local Bodies. Please confirm guidelines with your local municipal/block office."
  },
  {
    id: "micro-business-loans",
    scheme: "Pradhan Mantri Mudra Yojana (PMMY) & Stand-Up India",
    category: "Business & Entrepreneurship",
    keywords: ["business", "loan", "startup", "entrepreneur", "shop", "enterprise", "vendor", "micro", "mudra", "small business", "capital"],
    description: "Financial initiative providing collateral-free loans to non-corporate, non-farm micro and small enterprises to foster self-employment and business growth.",
    targetBeneficiaries: "Small shopkeepers, street vendors, artisans, micro-manufacturers, small service enterprises, and women entrepreneurs.",
    eligibility: [
      "Any Indian citizen having a viable business plan for non-farm income-generating activity.",
      "Loans categorized into 3 tiers: Shishu (up to ₹50,000), Kishor (₹50,000 to ₹5 Lakh), Tarun (₹5 Lakh to ₹10 Lakh).",
      "No prior loan default with any financial institution."
    ],
    benefits: [
      "Collateral-free loans up to ₹10 Lakh with competitive interest rates.",
      "Mudra Card issued for working capital overdraft transactions.",
      "No processing fees for Shishu loans."
    ],
    requiredDocuments: [
      "Aadhaar Card & PAN Card",
      "Proof of Business Address (Utility bill / Rent agreement / GST registration)",
      "Business Plan / Project Report",
      "Bank Statement for last 6 months",
      "Passport-size Photographs"
    ],
    howToApply: [
      "Prepare your business proposal and approach any commercial bank, RRB, MFI, or apply online via udyamimitra.in.",
      "Fill out the Mudra Loan Application form corresponding to your desired category (Shishu / Kishor / Tarun).",
      "Submit required identity, address, and business proofs for loan appraisal."
    ],
    followUpQuestion: "What is your target loan amount: Shishu (up to ₹50,000), Kishor (up to ₹5 Lakh), or Tarun (up to ₹10 Lakh)?",
    disclaimer: "Important Guidance: Loan sanctioning depends on bank credit evaluation and business viability. Verify terms directly with participating lenders."
  }
];

function findPolicy(query) {
  if (!query || typeof query !== "string") return POLICIES_DATABASE[0];
  const lower = query.toLowerCase();

  let best = null;
  let maxScore = 0;

  for (const policy of POLICIES_DATABASE) {
    let score = 0;
    if (lower.includes(policy.scheme.toLowerCase())) score += 10;
    if (lower.includes(policy.category.toLowerCase())) score += 5;

    for (const kw of policy.keywords) {
      if (lower.includes(kw)) score += kw.split(" ").length * 2;
    }

    if (score > maxScore) {
      maxScore = score;
      best = policy;
    }
  }

  if (best && maxScore > 0) {
    return best;
  }

  // Fallback for general policy queries
  return {
    id: "general-guidance",
    scheme: "General Public Welfare & Social Security Guidance",
    category: "General Governance",
    keywords: [],
    description: "General guidance on accessing public welfare programs, government benefit schemes, and citizen entitlements across state and central departments.",
    targetBeneficiaries: "All Indian citizens seeking guidance on public welfare, financial support, and social security programs.",
    eligibility: [
      "Indian citizenship and valid government-issued photo identity proof.",
      "Income, age, or occupational criteria as defined by specific program guidelines.",
      "Residence in the relevant state or district offering the welfare scheme."
    ],
    benefits: [
      "Access to direct financial assistance, subsidized essential services, healthcare, or educational grants.",
      "Integration into Direct Benefit Transfer (DBT) framework for direct bank transfers.",
      "Empowerment through transparent, digital service delivery."
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Proof of Residence (Utility Bill / Ration Card / Voter ID)",
      "Income Certificate (if seeking financial / BPL benefits)",
      "Active Bank Account Passbook",
      "Recent Passport-size Photographs"
    ],
    howToApply: [
      "Identify the specific government portal (e.g., myscheme.gov.in or national portals).",
      "Visit your local Common Service Centre (CSC), e-Seva Centre, or District Nodal Office.",
      "Submit application with supporting identity and eligibility documents."
    ],
    followUpQuestion: "To help provide more specific scheme details, could you tell us your primary area of interest (e.g. Student Scholarships, Agriculture, Senior Citizens, Healthcare, or Housing)?",
    disclaimer: "Important Guidance: Requirements, eligibility criteria, and benefit structures vary by scheme and location. Please verify details on official government portals (myscheme.gov.in)."
  };
}

async function runWithAI(input) {
  const Groq = require("groq-sdk");
  const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

  const prompt = `You are an expert AI Policy Assistant for digital governance. A citizen is asking: "${input}"

Provide clear, accurate, and structured information about relevant government policies or welfare schemes in simple language.
Do NOT invent fake official website links or unverified claims.

Respond ONLY with a valid JSON object matching this exact structure:
{
  "scheme": "Official Name of Scheme or Policy",
  "category": "Category name (e.g., Education, Agriculture, Healthcare, etc.)",
  "description": "Simple language description of the scheme",
  "targetBeneficiaries": "Clear statement of who is eligible / targeted",
  "eligibility": ["Eligibility point 1", "Eligibility point 2", "Eligibility point 3"],
  "benefits": ["Major benefit 1", "Major benefit 2", "Major benefit 3"],
  "requiredDocuments": ["Document 1", "Document 2", "Document 3"],
  "howToApply": ["Step 1 description", "Step 2 description", "Step 3 description"],
  "followUpQuestion": "A helpful follow-up question if the user needs further specific assistance",
  "disclaimer": "Important Guidance: Scheme requirements and eligibility criteria are subject to change. Please verify current details on official government sources."
}`;

  const response = await client.chat.completions.create({
    model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.3,
    response_format: { type: "json_object" }
  });

  return JSON.parse(response.choices[0].message.content);
}

async function run(input) {
  let queryText = "";
  if (typeof input === "string") {
    queryText = input;
  } else if (typeof input === "object" && input !== null) {
    queryText = input.query || input.input || input.question || "";
  }

  if (process.env.GROQ_API_KEY) {
    try {
      return await runWithAI(queryText);
    } catch (err) {
      console.warn("Groq call failed for Policy Assistant, falling back to rule-based logic:", err.message);
    }
  }

  // Fallback engine
  const policy = findPolicy(queryText);

  return {
    scheme: policy.scheme,
    category: policy.category,
    description: policy.description,
    targetBeneficiaries: policy.targetBeneficiaries,
    eligibility: policy.eligibility,
    benefits: policy.benefits,
    requiredDocuments: policy.requiredDocuments,
    howToApply: policy.howToApply,
    followUpQuestion: policy.followUpQuestion,
    disclaimer: policy.disclaimer
  };
}

module.exports = { run, POLICIES_DATABASE };
