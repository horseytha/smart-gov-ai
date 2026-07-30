/**
 * Public Service Assistant Agent
 * Helps citizens find the correct government service or department for their needs and guides them through the process.
 */

const PUBLIC_SERVICES_DATABASE = [
  {
    id: "driving-licence",
    service: "Driving Licence Application",
    department: "Regional Transport Office (RTO) / Ministry of Road Transport & Highways",
    serviceType: "Transport & Driving Permitting Service",
    keywords: ["driving licence", "driving license", "dl", "drive", "driver", "vehicle licence", "learner licence", "rto"],
    generalProcess: [
      "Apply online through the official Parivahan Sarathi transport portal or visit your local RTO.",
      "Fill out the driving licence application form and pay the prescribed fee.",
      "Upload required identity, address, and date of birth proof documents.",
      "Book an online appointment for the Learner's Licence test (if applying for the first time).",
      "Pass the driving skill test at the RTO track after holding a Learner's Licence for at least 30 days.",
      "Receive your physical or digital Driving Licence upon passing the driving test."
    ],
    commonDocuments: [
      "Aadhaar Card / Voter ID / Passport (Identity Proof)",
      "Proof of Address (Utility Bill / Bank Passbook)",
      "Date of Birth Proof (Birth Certificate / Class 10 Marksheet)",
      "Passport-size Photographs",
      "Medical Certificate (Form 1A, required for applicants over 40 or commercial DL)",
      "Valid Learner's Licence (for Permanent DL application)"
    ],
    processingTime: "30 days after successfully passing the RTO driving test (7–10 days for Learner's Licence).",
    office: "Nearest Regional Transport Office (RTO) / Parivahan e-Services Portal (parivahan.gov.in)",
    nextAction: "Visit the official transport service portal (parivahan.gov.in) or your local RTO to complete application Form 1 and schedule your slot.",
    followUpQuestion: "Are you applying for a fresh Learner's Licence, converting to a Permanent DL, or requesting a DL renewal/duplicate?",
    disclaimer: "Important Guidance: Driving test slot availability and medical check requirements vary by RTO state jurisdiction. Verify procedures on your state transport portal."
  },
  {
    id: "birth-certificate",
    service: "Birth Certificate Registration & Issuance",
    department: "Local Municipal Corporation / Municipality / Gram Panchayat / Civil Registration System (CRS)",
    serviceType: "Civil Registration & Vital Statistics",
    keywords: ["birth certificate", "birth registration", "born", "baby", "birth proof", "child birth", "delivery record"],
    generalProcess: [
      "Obtain the official birth reporting form/discharge summary from the hospital or medical institution where the birth occurred.",
      "Submit the birth registration application to the local registrar (Municipal Corporation / Gram Panchayat) within 21 days of birth.",
      "Upload or present parents' identity and address proof documents.",
      "Pay the nominal registration fee (free if registered within 21 days).",
      "Collect the official Birth Certificate from the municipal office or download the digital signed copy from the state Civil Registration portal."
    ],
    commonDocuments: [
      "Hospital Discharge Summary / Delivery Record Slip",
      "Parents' Aadhaar Cards",
      "Marriage Certificate of Parents (if available)",
      "Proof of Residence of Parents (Utility Bill / Ration Card)",
      "Identity Proof of Informant"
    ],
    processingTime: "7 to 15 days (if registered within 21 days of birth). Delayed registrations may take 30 days.",
    office: "Municipal Corporation Office / Gram Panchayat Office / Public Health Department",
    nextAction: "Contact your local municipal corporation or hospital registration counter with the hospital discharge slip to initiate birth registration.",
    followUpQuestion: "Was the child born in a hospital/nursing home or at home, and did the birth occur within the last 21 days?",
    disclaimer: "Important Guidance: Registrations delayed beyond 21 days require an affidavit and Executive Magistrate permission. Verify local municipal rules."
  },
  {
    id: "income-certificate",
    service: "Income Certificate Issuance",
    department: "Revenue Department / Tahsildar Office / District Collectorate",
    serviceType: "Revenue & Citizen Certificate Service",
    keywords: ["income certificate", "income proof", "salary certificate", "annual income", "tahsildar", "revenue", "income level"],
    generalProcess: [
      "Obtain the Income Certificate application form online via your state e-District portal or at an e-Seva / CSC Centre.",
      "Fill in total annual income details of all earning family members.",
      "Attach salary slips, ITR filings, or bank statements along with a self-declaration affidavit.",
      "Submit the application for field verification by the Village Revenue Officer (VRO) / Revenue Inspector (RI).",
      "Collect the official Tahsildar-signed Income Certificate upon verification."
    ],
    commonDocuments: [
      "Aadhaar Card of Applicant & Family Head",
      "Ration Card / BPL Card",
      "Salary Slip / Form 16 / ITR / Bank Statement (last 6 months)",
      "Self-Declaration Affidavit on Stamp Paper",
      "Recent Passport-size Photograph"
    ],
    processingTime: "7 to 15 working days.",
    office: "Tahsildar Office / e-District Citizen Portal / Common Service Centre (CSC)",
    nextAction: "Apply through your state e-District online portal or visit your local Tahsildar office / CSC with your salary slip or bank statement.",
    followUpQuestion: "Are you applying for an Income Certificate for college scholarship eligibility, fee reimbursement, or government scheme benefits?",
    disclaimer: "Important Guidance: Income certificates are typically valid for one financial year. Ensure income details match recent bank/ITR records."
  },
  {
    id: "aadhaar-services",
    service: "Aadhaar Card Enrollment & Update Services",
    department: "Unique Identification Authority of India (UIDAI)",
    serviceType: "National Identity & Biometric Registration",
    keywords: ["aadhaar", "aadhar", "uid", "uidai", "biometric", "aadhaar card", "aadhaar update", "address update aadhaar"],
    generalProcess: [
      "Locate your nearest authorized Aadhaar Enrollment Centre or book an online appointment at uidai.gov.in.",
      "Fill out the Aadhaar Enrollment / Update Form.",
      "Submit valid Proof of Identity (POI) and Proof of Address (POA) documents.",
      "Provide biometric data (fingerprints, iris scan, facial photograph) at the center.",
      "Receive an Enrollment Slip containing your 14-digit Enrollment ID (EID).",
      "Download e-Aadhaar online from uidai.gov.in once processed."
    ],
    commonDocuments: [
      "Proof of Identity (Passport / PAN Card / Voter ID)",
      "Proof of Address (Utility Bill / Bank Statement / Passport)",
      "Date of Birth Proof (Birth Certificate / SSLC Marksheet)",
      "Existing Aadhaar Card (for demographic/biometric update)"
    ],
    processingTime: "Up to 90 days for new enrollment or major updates (often completed in 7–15 days).",
    office: "Aadhaar Seva Kendra (ASK) / Authorized Bank Branch / Post Office / uidai.gov.in",
    nextAction: "Book an appointment online at resident.uidai.gov.in or visit your nearest Aadhaar Seva Kendra / Post Office with valid ID and address proof.",
    followUpQuestion: "Do you need a new Aadhaar enrollment or a demographic update (such as address, mobile number, or name correction)?",
    disclaimer: "Important Guidance: Mobile number updates require mandatory physical biometric verification at an Aadhaar Seva Kendra."
  },
  {
    id: "pan-card",
    service: "PAN Card Application & Correction",
    department: "Income Tax Department / NSDL (Protean) / UTIITSL",
    serviceType: "Tax Identification & Financial Services",
    keywords: ["pan", "pan card", "income tax", "permanent account number", "tax id", "nsdl", "utiitsl"],
    generalProcess: [
      "Apply online via the NSDL (Protean) or UTIITSL portal (or access instant e-PAN via Income Tax e-filing portal).",
      "Fill Form 49A (for Indian Citizens) or Form 49AA (for Foreign Citizens).",
      "Upload Aadhaar details, proof of identity, address, and date of birth.",
      "Authenticate online using Aadhaar OTP (e-KYC) or send physical signed documents.",
      "Pay processing fee online.",
      "Receive e-PAN via email within 48 hours and physical card by post."
    ],
    commonDocuments: [
      "Aadhaar Card (serves as proof of identity, address, and DOB for instant e-PAN)",
      "Voter ID / Passport / Driving Licence (alternate identity proof)",
      "Recent Passport-size Photographs (if applying offline)"
    ],
    processingTime: "Instant to 48 hours for e-PAN; 15 to 20 days for physical PAN card delivery.",
    office: "NSDL / UTIITSL Online Portal / TIN Facilitation Centre",
    nextAction: "If you have an Aadhaar-linked mobile number, use the Income Tax e-filing portal for instant free e-PAN, or apply via Protean NSDL.",
    followUpQuestion: "Would you like to apply for a new PAN card or request a correction in an existing PAN card?",
    disclaimer: "Important Guidance: Linking your PAN with Aadhaar is mandatory for filing tax returns and banking operations."
  },
  {
    id: "passport-services",
    service: "Passport Application & Renewal",
    department: "Consular, Passport & Visa Division / Ministry of External Affairs",
    serviceType: "Travel Identification & International Documentation",
    keywords: ["passport", "passport seva", "psk", "travel document", "tatkal passport", "visa", "reissue passport"],
    generalProcess: [
      "Register and fill application Form online at passportindia.gov.in.",
      "Pay application fee online and schedule an appointment at your nearest Passport Seva Kendra (PSK) or Post Office PSK (POPSK).",
      "Visit PSK on appointment date with original documents for document verification, photo capture, and biometrics.",
      "Undergo police verification at your local police station.",
      "Receive printed passport via Speed Post."
    ],
    commonDocuments: [
      "Aadhaar Card",
      "PAN Card",
      "Proof of Birth (Birth Certificate / Class 10 Marksheet)",
      "Proof of Address (Utility Bill / Bank Passbook / Rent Agreement)",
      "2 Passport-size Photographs (for POPSK)"
    ],
    processingTime: "30 to 45 days (Normal Application); 7 to 14 days (Tatkal Application).",
    office: "Passport Seva Kendra (PSK) / Post Office Passport Seva Kendra (POPSK) / passportindia.gov.in",
    nextAction: "Create an account on passportindia.gov.in, complete the online application, pay the fee, and book a PSK appointment slot.",
    followUpQuestion: "Are you applying for a fresh normal passport, Tatkal urgent passport, or passport renewal/reissue?",
    disclaimer: "Important Guidance: Original documents and self-attested photocopies are mandatory during PSK verification appointments."
  },
  {
    id: "voter-id",
    service: "Voter ID (EPIC) Registration & Correction",
    department: "Election Commission of India (ECI) / Chief Electoral Officer (CEO)",
    serviceType: "Electoral Registration & Voting Rights",
    keywords: ["voter id", "voter card", "epic", "election card", "vote", "voter registration", "voter portal", "form 6"],
    generalProcess: [
      "Register online at voters.eci.gov.in or download the Voters Helpline App.",
      "Fill Form 6 for fresh voter registration (or Form 8 for address change / correction).",
      "Upload proof of age, proof of residence, and passport photograph.",
      "Application is verified by local Booth Level Officer (BLO).",
      "EPIC number is generated and digital e-EPIC can be downloaded online.",
      "Physical PVC Voter ID card is delivered by post."
    ],
    commonDocuments: [
      "Proof of Age (Aadhaar / Birth Certificate / Marksheet)",
      "Proof of Residence (Aadhaar / Utility Bill / Bank Statement)",
      "Recent Passport-size Photograph"
    ],
    processingTime: "30 days.",
    office: "Voters Portal (voters.eci.gov.in) / Electoral Registration Officer (ERO) Office",
    nextAction: "Visit voters.eci.gov.in or use the Voters Helpline App to fill Form 6 with your current residence proof.",
    followUpQuestion: "Are you registering as a new voter (Form 6) or updating your address/details on an existing Voter ID (Form 8)?",
    disclaimer: "Important Guidance: Electoral roll updates are paused during active election code of conduct periods in designated constituencies."
  },
  {
    id: "caste-certificate",
    service: "Caste / Community Certificate Issuance",
    department: "Revenue Department / Tahsildar Office",
    serviceType: "Social Security & Reservation Certification",
    keywords: ["caste certificate", "sc certificate", "st certificate", "obc certificate", "community certificate", "caste"],
    generalProcess: [
      "Apply online via state e-District portal or at Tahsildar / CSC office.",
      "Submit application with father's/relative's caste certificate or school leaving certificate.",
      "Application undergoes field inquiry by Revenue Inspector.",
      "Certificate issued under digital signature of Revenue Officer."
    ],
    commonDocuments: [
      "Aadhaar Card",
      "Ration Card",
      "Father's / Blood Relative's Caste Certificate",
      "School Transfer Certificate (TC) mentioning caste",
      "Affidavit on Stamp Paper"
    ],
    processingTime: "15 to 30 days.",
    office: "Tahsildar Office / Revenue Department / CSC Centre",
    nextAction: "Submit application on your state e-District portal along with school leaving certificate or father's caste proof.",
    followUpQuestion: "Do you have a blood relative's existing caste certificate or school transfer certificate specifying caste?",
    disclaimer: "Important Guidance: OBC non-creamy layer certificates require annual income re-verification."
  },
  {
    id: "ration-card",
    service: "Ration Card Application & Family Member Addition",
    department: "Food & Civil Supplies Department / Public Distribution System (PDS)",
    serviceType: "Food Security & Essential Commodities Distribution",
    keywords: ["ration card", "ration", "food card", "pds", "bpl card", "nfsa", "food supplies"],
    generalProcess: [
      "Submit application form at Taluk Supply Office or state PDS portal.",
      "Include Aadhaar details for all family members to be listed.",
      "Inspection conducted by Ration Inspector.",
      "Ration card issued and linked to local Fair Price Shop (FPS)."
    ],
    commonDocuments: [
      "Aadhaar Card of all family members",
      "Proof of Residence (Electricity bill / Rent agreement)",
      "Income Certificate / BPL proof",
      "Passport-size Photographs of head of family",
      "Gas connection details (if any)"
    ],
    processingTime: "30 days.",
    office: "Taluk / Block Supply Office / Food & Civil Supplies Department",
    nextAction: "Visit your local Block Supply Office or state PDS portal with Aadhaar cards of all family members.",
    followUpQuestion: "Are you applying for a new Ration Card or adding a family member / changing address on an existing card?",
    disclaimer: "Important Guidance: Aadhaar seeding is mandatory for all family members under One Nation One Ration Card (ONORC)."
  },
  {
    id: "property-registration",
    service: "Property Registration & Stamp Duty Payment",
    department: "Registration & Stamps Department / Sub-Registrar Office (SRO)",
    serviceType: "Property Ownership & Land Revenue Services",
    keywords: ["property registration", "stamp duty", "sub registrar", "sro", "deed", "land registration", "plot registration", "flat registration"],
    generalProcess: [
      "Draft property deed through licensed deed writer or legal expert.",
      "Calculate stamp duty and registration fees on state registration portal.",
      "Pay stamp duty fees online and book SRO appointment slot.",
      "Buyer, seller, and two witnesses present at Sub-Registrar Office for biometrics.",
      "Registered property deed copy issued."
    ],
    commonDocuments: [
      "Original Sale Deed / Conveyance Deed draft",
      "PAN Card & Aadhaar Card of Buyer & Seller",
      "Encumbrance Certificate (EC)",
      "Property Tax Payment Receipts",
      "2 Witnesses with valid photo ID"
    ],
    processingTime: "Same day at SRO (upon slot booking); deed document delivered in 1–3 days.",
    office: "Sub-Registrar Office (SRO) / State Registration Portal",
    nextAction: "Calculate stamp duty on your state registration portal, pay fees online, and book an SRO appointment slot.",
    followUpQuestion: "Are you registering a fresh land plot/flat purchase, gift deed, or lease agreement?",
    disclaimer: "Important Guidance: Encumbrance Certificate (EC) verification prior to registration is recommended to clear property title disputes."
  }
];

function findPublicService(query) {
  if (!query || typeof query !== "string") return PUBLIC_SERVICES_DATABASE[0];
  const lower = query.toLowerCase();

  let best = null;
  let maxScore = 0;

  for (const serviceItem of PUBLIC_SERVICES_DATABASE) {
    let score = 0;
    if (lower.includes(serviceItem.service.toLowerCase())) score += 10;
    if (lower.includes(serviceItem.department.toLowerCase())) score += 5;

    for (const kw of serviceItem.keywords) {
      if (lower.includes(kw)) score += kw.split(" ").length * 2;
    }

    if (score > maxScore) {
      maxScore = score;
      best = serviceItem;
    }
  }

  if (best && maxScore > 0) {
    return best;
  }

  // General fallback response for custom queries
  return {
    id: "custom-service",
    service: query.trim() || "General Public Service Request",
    department: "Relevant State / Central Government Department & Local Administration",
    serviceType: "General Citizen Public Service",
    generalProcess: [
      "Identify the specific government department or local municipal authority responsible for this service.",
      "Visit the state official e-District portal or local Common Service Centre (CSC) to obtain the application form.",
      "Prepare identity, address, and service-specific supporting documents.",
      "Submit the application online or at the designated government office counter.",
      "Track application status using the acknowledgement / reference number issued."
    ],
    commonDocuments: [
      "Aadhaar Card / Voter ID (Identity Proof)",
      "Proof of Address (Utility Bill / Bank Passbook)",
      "Passport-size Photographs",
      "Service Application Form & Specific Supporting Documents"
    ],
    processingTime: "15 to 30 working days (varies by department).",
    office: "Nearest Common Service Centre (CSC) / e-Seva Centre / District Collectorate / Municipal Office",
    nextAction: "Visit your local Common Service Centre (CSC) or state official portal for detailed service application guidelines.",
    followUpQuestion: "Could you specify the city/state or exact nature of the service to help pinpoint the precise office and application portal?",
    disclaimer: "Important Guidance: Application processes and required documents differ across state jurisdictions. Please verify with official government sources."
  };
}

async function runWithAI(input) {
  const Groq = require("groq-sdk");
  const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

  const prompt = `You are an expert AI Public Service Assistant for digital governance. A citizen is asking: "${input}"

Identify the appropriate government service, responsible department, and explain the step-by-step process clearly.
Do NOT invent fake URLs or unverified government rules.

Respond ONLY with a valid JSON object matching this exact structure:
{
  "service": "Name of the Government Service",
  "department": "Responsible Government Department or Authority Name",
  "serviceType": "Type of Service or Application",
  "generalProcess": ["Step 1", "Step 2", "Step 3", "Step 4"],
  "commonDocuments": ["Document 1", "Document 2", "Document 3"],
  "processingTime": "Expected processing timeframe",
  "office": "Appropriate office or service centre to approach",
  "nextAction": "Recommended immediate next action for the citizen",
  "followUpQuestion": "A helpful follow-up question if request is brief or ambiguous",
  "disclaimer": "Important Guidance: Requirements and application procedures may change. Always verify details on official government portals."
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
    queryText = input.query || input.input || input.service || "";
  }

  if (process.env.GROQ_API_KEY) {
    try {
      return await runWithAI(queryText);
    } catch (err) {
      console.warn("Groq call failed for Public Service Assistant, falling back to rule-based logic:", err.message);
    }
  }

  const matched = findPublicService(queryText);

  return {
    service: matched.service,
    department: matched.department,
    serviceType: matched.serviceType,
    generalProcess: matched.generalProcess,
    commonDocuments: matched.commonDocuments,
    processingTime: matched.processingTime,
    office: matched.office,
    nextAction: matched.nextAction,
    followUpQuestion: matched.followUpQuestion,
    disclaimer: matched.disclaimer
  };
}

module.exports = { run, PUBLIC_SERVICES_DATABASE };
