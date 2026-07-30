/**
 * Citizen Grievance Agent
 * Analyzes citizen complaints and returns structured grievance data.
 * Uses rule-based logic by default; plug in an LLM by setting GROQ_API_KEY in .env
 */

const CATEGORIES = [
  {
    name: "Roads and Transportation",
    department: "Municipal Road Maintenance Department",
    keywords: ["road", "pothole", "highway", "traffic", "bridge", "footpath", "pavement", "signal", "transport", "bus route", "vehicle", "parking", "road damage", "road repair", "road block"],
  },
  {
    name: "Water Supply",
    department: "Water Supply and Sewerage Board",
    keywords: ["water", "pipe", "leak", "supply", "drainage", "sewage", "flood", "tap", "borewell", "tank", "contamination", "drinking"],
  },
  {
    name: "Electricity and Street Lights",
    department: "Electricity Distribution Department",
    keywords: ["electricity", "power", "light", "street light", "outage", "blackout", "wire", "transformer", "voltage", "electric", "lamp", "bulb"],
  },
  {
    name: "Sanitation and Garbage",
    department: "Municipal Sanitation Department",
    keywords: ["garbage", "waste", "trash", "sanitation", "dirty", "dump", "litter", "sewage", "smell", "odor", "hygiene", "toilet", "drain", "sweeping", "cleaning", "collected", "collection"],
  },
  {
    name: "Public Safety",
    department: "Local Police and Public Safety Department",
    keywords: ["crime", "theft", "robbery", "unsafe", "danger", "police", "security", "violence", "harassment", "accident", "fire", "emergency", "illegal"],
  },
  {
    name: "Healthcare",
    department: "District Health Department",
    keywords: ["hospital", "doctor", "medicine", "health", "clinic", "ambulance", "disease", "medical", "nurse", "treatment", "pharmacy", "patient"],
  },
  {
    name: "Education",
    department: "District Education Department",
    keywords: ["school", "college", "teacher", "student", "education", "class", "exam", "university", "library", "scholarship", "admission", "fee"],
  },
  {
    name: "Government Services",
    department: "District Collectorate / e-Governance Cell",
    keywords: ["certificate", "license", "permit", "ration", "pension", "subsidy", "document", "registration", "office", "government", "official", "corruption", "bribe", "delay", "service"],
  },
];

const PRIORITY_RULES = [
  { level: "Critical", keywords: ["emergency", "fire", "flood", "accident", "death", "injury", "collapse", "explosion", "critical", "urgent", "immediate"] },
  { level: "High", keywords: ["pothole", "no water", "no electricity", "power cut", "crime", "theft", "unsafe", "broken", "damaged", "blocked", "overflow"] },
  { level: "Medium", keywords: ["delay", "slow", "irregular", "poor", "bad", "issue", "problem", "complaint", "not working", "missing"] },
];

function categorize(text) {
  const lower = text.toLowerCase();
  let best = { category: CATEGORIES[CATEGORIES.length - 1], score: 0 };

  for (const cat of CATEGORIES) {
    // Weight longer/more specific keyword matches higher
    const score = cat.keywords.reduce((acc, kw) => {
      if (lower.includes(kw)) acc += kw.split(" ").length; // multi-word = higher weight
      return acc;
    }, 0);
    if (score > best.score) {
      best = { category: cat, score };
    }
  }
  return best.category;
}

function getPriority(text) {
  const lower = text.toLowerCase();
  for (const rule of PRIORITY_RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule.level;
    }
  }
  return "Low";
}

function summarize(text) {
  const sentences = text.match(/[^.!?]+[.!?]*/g) || [text];
  const first = sentences[0].trim();
  // Capitalize first letter, ensure it ends with a period
  return first.charAt(0).toUpperCase() + first.slice(1) + (first.endsWith(".") ? "" : ".");
}

function getRecommendedAction(category, priority) {
  const urgency = priority === "Critical" || priority === "High" ? "immediately" : "at the earliest";
  return `Forward the complaint to the ${category.department} for inspection and resolution ${urgency}.`;
}

async function runWithAI(input) {
  const Groq = require("groq-sdk");
  const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

  const categoryNames = CATEGORIES.map((c) => c.name).join(", ");

  const prompt = `You are a government grievance analysis assistant. Analyze the following citizen complaint and respond ONLY with a valid JSON object.

Complaint: "${input}"

Respond with this exact JSON structure:
{
  "summary": "One sentence summary of the complaint",
  "category": "One of: ${categoryNames}",
  "priority": "One of: Low, Medium, High, Critical",
  "department": "The responsible government department name",
  "recommendedAction": "Specific recommended next action"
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
  if (process.env.GROQ_API_KEY) {
    try {
      return await runWithAI(input);
    } catch (err) {
      console.warn("Groq call failed, falling back to rule-based logic:", err.message);
    }
  }

  // Rule-based fallback
  const category = categorize(input);
  const priority = getPriority(input);

  return {
    summary: summarize(input),
    category: category.name,
    priority,
    department: category.department,
    recommendedAction: getRecommendedAction(category, priority),
  };
}

module.exports = { run };
