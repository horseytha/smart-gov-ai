/**
 * Document Management Agent
 * Identifies required documents for government services, compares them against user's available documents,
 * identifies missing items, generates document checklists, and provides clear citizen guidance.
 */

const SERVICES = [
  {
    id: "aadhaar",
    name: "Aadhaar Card",
    keywords: ["aadhaar", "aadhar", "uid", "biometric", "identity card"],
    documents: [
      "Proof of Identity (Passport / Voter ID / PAN)",
      "Proof of Address (Utility Bill / Bank Statement)",
      "Date of Birth Proof (Birth Certificate / Marksheet)"
    ],
    office: "Nearest Aadhaar Enrollment Centre / Post Office",
    timeframe: "90 days",
    tips: "Ensure your demographic details match across all submitted proof documents."
  },
  {
    id: "passport",
    name: "Passport",
    keywords: ["passport", "travel document", "international travel", "visa"],
    documents: [
      "Aadhaar Card",
      "PAN Card",
      "Birth Certificate / Class 10 Marksheet (DOB Proof)",
      "Proof of Address (Utility Bill / Bank Passbook)",
      "2 Passport-size Photographs"
    ],
    office: "Passport Seva Kendra (PSK) / Post Office Passport Seva Kendra",
    timeframe: "30–45 days (Normal), 7–14 days (Tatkal)",
    tips: "Carry original copies of all uploaded documents along with two sets of self-attested photocopies."
  },
  {
    id: "voter-id",
    name: "Voter ID (EPIC)",
    keywords: ["voter id", "voter card", "election card", "epic", "vote", "voting"],
    documents: [
      "Proof of Age (Birth Certificate / Aadhaar / Marksheet)",
      "Proof of Residence (Aadhaar / Utility Bill / Bank Statement)",
      "Recent Passport-size Photograph"
    ],
    office: "Electoral Registration Officer (ERO) / Online at voters.eci.gov.in",
    timeframe: "30 days",
    tips: "Ensure your current residential address matches your proof of residence."
  },
  {
    id: "driving-licence",
    name: "Driving Licence",
    keywords: ["driving licence", "driving license", "dl", "drive", "vehicle licence"],
    documents: [
      "Aadhaar Card (Identity + Address proof)",
      "Date of Birth Proof (Birth Certificate / Marksheet)",
      "Passport-size Photographs",
      "Medical Certificate (Form 1A)",
      "Learner's Licence (for Permanent DL)"
    ],
    office: "Regional Transport Office (RTO)",
    timeframe: "30 days after passing driving test",
    tips: "Apply for permanent DL between 30 and 180 days from the date of Learner's Licence issue."
  },
  {
    id: "pan-card",
    name: "PAN Card",
    keywords: ["pan card", "pan", "income tax", "tax id", "permanent account"],
    documents: [
      "Proof of Identity (Aadhaar / Passport / Voter ID)",
      "Proof of Address (Aadhaar / Utility Bill)",
      "Date of Birth Proof",
      "Passport-size Photograph"
    ],
    office: "NSDL / UTIITSL online portal or nearest TIN facilitation centre",
    timeframe: "15–20 days",
    tips: "Linking your Aadhaar card enables instant e-PAN generation via the Income Tax e-filing portal."
  },
  {
    id: "ration-card",
    name: "Ration Card",
    keywords: ["ration card", "ration", "food card", "pds", "public distribution", "bpl card"],
    documents: [
      "Aadhaar Card of all family members",
      "Proof of Residence (Electricity bill / Rent agreement)",
      "Income Certificate",
      "Recent Passport-size Photographs of head of family",
      "Gas Connection Details (if any)"
    ],
    office: "Taluk / Block Supply Office",
    timeframe: "30 days",
    tips: "Ensure all family members' Aadhaar details are linked to avoid rejection."
  },
  {
    id: "income-certificate",
    name: "Income Certificate",
    keywords: ["income certificate", "income proof", "salary certificate", "annual income"],
    documents: [
      "Aadhaar Card",
      "Ration Card",
      "Salary Slip / Bank Statement (last 3 months)",
      "Self-declaration Affidavit",
      "Passport-size Photograph"
    ],
    office: "Tahsildar Office / District Collectorate / e-Seva Centre",
    timeframe: "7–15 days",
    tips: "Provide recent salary slips or ITR filings to verify income claims."
  },
  {
    id: "caste-certificate",
    name: "Caste Certificate",
    keywords: ["caste certificate", "sc certificate", "st certificate", "obc certificate", "community certificate", "caste"],
    documents: [
      "Aadhaar Card",
      "Ration Card",
      "Father's / Relative's Caste Certificate",
      "School Transfer Certificate (TC)",
      "Affidavit on Stamp Paper"
    ],
    office: "Tahsildar Office / Revenue Department",
    timeframe: "15–30 days",
    tips: "Submitting school transfer certificates mentioning caste speeds up verification."
  },
  {
    id: "birth-certificate",
    name: "Birth Certificate",
    keywords: ["birth certificate", "birth proof", "born", "date of birth certificate"],
    documents: [
      "Hospital Discharge Summary / Delivery Record",
      "Parents' Aadhaar Cards",
      "Marriage Certificate of Parents",
      "Proof of Address"
    ],
    office: "Municipal Corporation / Gram Panchayat",
    timeframe: "7 days (if registered within 21 days of birth)",
    tips: "Registration within 21 days of birth avoids late registration fees and affidavit requirements."
  },
  {
    id: "marriage-certificate",
    name: "Marriage Certificate",
    keywords: ["marriage certificate", "wedding certificate", "marriage registration", "married"],
    documents: [
      "Aadhaar Cards of both spouses",
      "Age Proof of both spouses (Birth certificate / Marksheet)",
      "Address Proof",
      "Passport-size Photographs of both spouses",
      "2 Witnesses with ID Proofs",
      "Marriage Invitation Card / Photograph"
    ],
    office: "Sub-Registrar Office / Municipal Corporation",
    timeframe: "15–30 days",
    tips: "Ensure witnesses bring original valid photo IDs to the registrar office."
  }
];

function findService(query) {
  if (!query) return SERVICES[0];
  const lower = typeof query === "string" ? query.toLowerCase() : "";
  
  const exact = SERVICES.find(s => s.name.toLowerCase() === lower || s.id === lower);
  if (exact) return exact;

  let best = null;
  let bestScore = 0;

  for (const service of SERVICES) {
    let score = 0;
    if (lower.includes(service.name.toLowerCase())) score += 5;
    for (const kw of service.keywords) {
      if (lower.includes(kw)) score += kw.split(" ").length;
    }
    if (score > bestScore) {
      bestScore = score;
      best = service;
    }
  }

  return best || {
    id: "custom",
    name: query.trim() || "General Government Service",
    keywords: [],
    documents: [
      "Proof of Identity (Aadhaar / Voter ID / Passport)",
      "Proof of Address (Utility Bill / Bank Passbook)",
      "Passport-size Photographs",
      "Service Application Form"
    ],
    office: "Nearest Government Service Centre / Common Service Centre (CSC)",
    timeframe: "15–30 days",
    tips: "Visit your nearest Common Service Centre (CSC) for service-specific guidance."
  };
}

function normalizeDoc(doc) {
  return doc.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function matchDocuments(requiredDocs, availableDocs) {
  const normalizedAvailable = (availableDocs || []).map(normalizeDoc);

  const checklist = requiredDocs.map((reqDoc) => {
    const normReq = normalizeDoc(reqDoc);
    const isPresent = normalizedAvailable.some((avail) => {
      if (!avail) return false;
      return normReq.includes(avail) || avail.includes(normReq);
    });

    return {
      document: reqDoc,
      status: isPresent ? "Present" : "Missing"
    };
  });

  const presentDocs = checklist.filter(item => item.status === "Present").map(item => item.document);
  const missingDocs = checklist.filter(item => item.status === "Missing").map(item => item.document);
  const total = requiredDocs.length;
  const countPresent = presentDocs.length;
  const readinessPercentage = total > 0 ? Math.round((countPresent / total) * 100) : 100;

  return { checklist, presentDocs, missingDocs, readinessPercentage };
}

function generateExplanation(serviceName, totalReq, countPresent, missingDocs, office) {
  if (missingDocs.length === 0) {
    return `Great news! You have all ${totalReq} required documents for ${serviceName}. You are 100% ready to submit your application at ${office}.`;
  }
  if (countPresent === 0) {
    return `You have not selected any of the ${totalReq} required documents for ${serviceName}. Please arrange the missing documents (${missingDocs.join(", ")}) before visiting ${office}.`;
  }
  return `You currently have ${countPresent} of ${totalReq} required documents for ${serviceName}. You are still missing ${missingDocs.length} document(s): ${missingDocs.join("; ")}. Please obtain these missing documents before applying at ${office}.`;
}

async function runWithAI(inputObj) {
  const Groq = require("groq-sdk");
  const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

  const prompt = `You are a Document Management Agent for digital governance. Analyze the user's document requirements.
Service details: ${JSON.stringify(inputObj)}

Respond ONLY with a valid JSON object:
{
  "service": "Service Name",
  "readinessPercentage": 75,
  "checklist": [ { "document": "Name", "status": "Present" or "Missing" } ],
  "presentDocs": ["Doc1"],
  "missingDocs": ["Doc2"],
  "office": "Where to apply",
  "timeframe": "Processing time",
  "explanation": "Clear explanation to the citizen regarding missing documents and next steps",
  "tips": "Practical tip for application"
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
  let serviceQuery = "";
  let userDocuments = [];

  if (typeof input === "string") {
    try {
      const parsed = JSON.parse(input);
      serviceQuery = parsed.service || parsed.query || input;
      userDocuments = parsed.userDocuments || parsed.availableDocuments || [];
    } catch (e) {
      serviceQuery = input;
    }
  } else if (typeof input === "object" && input !== null) {
    serviceQuery = input.service || input.query || input.input || "";
    userDocuments = input.userDocuments || input.availableDocuments || [];
  }

  const matchedService = findService(serviceQuery);
  const { checklist, presentDocs, missingDocs, readinessPercentage } = matchDocuments(
    matchedService.documents,
    userDocuments
  );

  const explanation = generateExplanation(
    matchedService.name,
    matchedService.documents.length,
    presentDocs.length,
    missingDocs,
    matchedService.office
  );

  const result = {
    service: matchedService.name,
    availableServices: SERVICES.map(s => ({ id: s.id, name: s.name })),
    requiredDocuments: matchedService.documents,
    userDocuments,
    checklist,
    presentDocs,
    missingDocs,
    readinessPercentage,
    office: matchedService.office,
    timeframe: matchedService.timeframe,
    explanation,
    tips: matchedService.tips
  };

  if (process.env.GROQ_API_KEY) {
    try {
      const aiResult = await runWithAI(result);
      return { ...result, ...aiResult };
    } catch (err) {
      console.warn("Groq document analysis failed, using rule-based response:", err.message);
    }
  }

  return result;
}

module.exports = { run, SERVICES };
