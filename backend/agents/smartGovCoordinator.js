/**
 * SmartGov Coordinator / Orchestrator Agent
 * Central multi-agent orchestrator for the SmartGov AI ecosystem.
 *
 * Responsibilities:
 * 1. Analyzes user natural-language requests to identify intent.
 * 2. Dynamically selects relevant specialized worker agents (1 or multiple).
 * 3. Executes worker agents sequentially or in parallel, passing relevant context where needed.
 * 4. Aggregates and synthesizes individual agent outputs into one clear, structured response.
 * 5. Supports LLM-based intent/synthesis if GROQ_API_KEY is configured, with a complete rule-based fallback engine.
 */

const grievanceAgent = require("./grievanceAgent");
const documentManagementAgent = require("./documentManagementAgent");
const policyAssistantAgent = require("./policyAssistantAgent");
const publicServiceAssistantAgent = require("./publicServiceAssistantAgent");
const complianceMonitoringAgent = require("./complianceMonitoringAgent");
const executiveDecisionSupportAgent = require("./executiveDecisionSupportAgent");

const AGENT_MAP = {
  grievance: {
    id: "grievance",
    name: "Citizen Grievance Agent",
    icon: "📝",
    module: grievanceAgent
  },
  documentManagement: {
    id: "documentManagement",
    name: "Document Management Agent",
    icon: "📄",
    module: documentManagementAgent
  },
  policyAssistant: {
    id: "policyAssistant",
    name: "Policy Assistant Agent",
    icon: "📚",
    module: policyAssistantAgent
  },
  publicServiceAssistant: {
    id: "publicServiceAssistant",
    name: "Public Service Assistant Agent",
    icon: "🏛️",
    module: publicServiceAssistantAgent
  },
  complianceMonitoring: {
    id: "complianceMonitoring",
    name: "Compliance Monitoring Agent",
    icon: "⚖️",
    module: complianceMonitoringAgent
  },
  executiveDecisionSupport: {
    id: "executiveDecisionSupport",
    name: "Executive Decision Support Agent",
    icon: "📊",
    module: executiveDecisionSupportAgent
  }
};

/**
 * Intelligent Intent Detection & Dynamic Agent Selection Router
 */
function detectIntentAndAgents(text) {
  const lower = text.toLowerCase();

  const scores = {
    grievance: 0,
    documentManagement: 0,
    policyAssistant: 0,
    publicServiceAssistant: 0,
    complianceMonitoring: 0,
    executiveDecisionSupport: 0
  };

  // Keyword weights
  const keywords = {
    grievance: ["pothole", "complaint", "grievance", "leak", "drainage", "garbage", "trash", "broken", "light", "outage", "crime", "report", "issue", "damage", "bribe", "delay"],
    documentManagement: ["document", "documents", "proof", "checklist", "missing", "certificate", "photo", "passbook", "marksheet", "readiness", "attached", "paperwork"],
    policyAssistant: ["scholarship", "scheme", "policy", "welfare", "benefit", "eligibility", "eligible", "stipend", "allowance", "kisan", "pm-jay", "ayushman", "pension", "mudra", "grant"],
    publicServiceAssistant: ["service", "department", "rto", "licence", "license", "passport", "voter id", "pan card", "where to apply", "how to apply", "application process", "office"],
    complianceMonitoring: ["compliance", "compliant", "rules", "regulation", "requirement", "requirements", "criteria", "satisfied", "complete", "incomplete", "validity", "standard", "noc"],
    executiveDecisionSupport: ["trend", "increase", "decrease", "prioritize", "priority", "district", "statistics", "%", "increase in", "decrease in", "metrics", "data", "executive", "decision", "resource"]
  };

  for (const [agentKey, kwList] of Object.entries(keywords)) {
    for (const kw of kwList) {
      if (lower.includes(kw)) {
        scores[agentKey] += kw.split(" ").length * 2;
      }
    }
  }

  // Explicit Scenario Pattern Matching
  // Scenario 1: Scholarship application + documents + process
  if (lower.includes("scholarship") || (lower.includes("college") && lower.includes("student"))) {
    scores.policyAssistant += 10;
    scores.documentManagement += 8;
    scores.publicServiceAssistant += 6;
  }

  // Scenario 2: Citizen complaint (pothole, road damage, report) + department + process/compliance
  if (lower.includes("pothole") || lower.includes("report it") || lower.includes("complaint process")) {
    scores.grievance += 10;
    scores.publicServiceAssistant += 8;
    scores.complianceMonitoring += 6;
  }

  // Scenario 3: Administrative statistics / decision support (district complaints, prioritize)
  if ((lower.includes("increase") || lower.includes("decrease") || lower.includes("district")) && (lower.includes("prioritize") || lower.includes("priority"))) {
    scores.executiveDecisionSupport += 12;
    scores.grievance += 8;
  }

  // Select agents with non-zero scores or top scoring agents
  const sorted = Object.entries(scores)
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1]);

  let selectedKeys = [];
  if (sorted.length > 0) {
    selectedKeys = sorted.map(([key]) => key);
  } else {
    // Default fallback if no keywords match specifically
    selectedKeys = ["publicServiceAssistant"];
  }

  // Limit max selected agents to top relevant ones (up to 4)
  if (selectedKeys.length > 4) {
    selectedKeys = selectedKeys.slice(0, 4);
  }

  // Determine intent title
  let intent = "Government Service & Citizen Guidance";
  if (selectedKeys.includes("policyAssistant") && selectedKeys.includes("documentManagement")) {
    intent = "Government Welfare Scheme & Document Verification";
  } else if (selectedKeys.includes("grievance") && selectedKeys.includes("executiveDecisionSupport")) {
    intent = "Governance Data Analysis & Administrative Decision Support";
  } else if (selectedKeys.includes("grievance") && selectedKeys.includes("publicServiceAssistant")) {
    intent = "Citizen Grievance Resolution & Department Routing";
  } else if (selectedKeys.includes("complianceMonitoring")) {
    intent = "Regulatory & Process Compliance Evaluation";
  }

  return { selectedKeys, intent };
}

/**
 * Executes the selected agents, passing output context sequentially when appropriate.
 */
async function executeSelectedAgents(userQuery, selectedKeys) {
  const agentResults = {};

  // Context container for inter-agent communication
  let accumulatedContext = { query: userQuery };

  for (const key of selectedKeys) {
    const agentObj = AGENT_MAP[key];
    if (!agentObj) continue;

    try {
      let inputPayload = userQuery;

      // Pass relevant inter-agent output context
      if (key === "documentManagement" && agentResults.policyAssistant) {
        const policyRes = agentResults.policyAssistant;
        inputPayload = {
          service: policyRes.scheme || userQuery,
          availableDocuments: policyRes.requiredDocuments || [],
          input: userQuery
        };
      } else if (key === "publicServiceAssistant" && agentResults.grievance) {
        const gRes = agentResults.grievance;
        inputPayload = {
          query: `${gRes.category || ""} ${gRes.department || ""} ${userQuery}`,
          service: gRes.category || userQuery
        };
      } else if (key === "complianceMonitoring" && agentResults.grievance) {
        inputPayload = {
          text: userQuery,
          category: agentResults.grievance.category || "auto"
        };
      }

      const result = await agentObj.module.run(inputPayload);
      agentResults[key] = result;

      // Enrich context for subsequent agents
      accumulatedContext[key] = result;
    } catch (err) {
      console.error(`Error running worker agent ${key}:`, err.message);
      agentResults[key] = { error: `Agent processing failed: ${err.message}` };
    }
  }

  return agentResults;
}

/**
 * Combines and synthesizes results from selected agents into a single clear structured response.
 */
function synthesizeRuleBased(userQuery, intent, selectedKeys, agentResults) {
  const sections = [];

  sections.push(`### 🎯 SmartGov Multi-Agent Collaboration Overview\n**Request Intent:** ${intent}\n**Collaborating Agents:** ${selectedKeys.map(k => AGENT_MAP[k].name).join(", ")}\n`);

  // Policy Assistant synthesis
  if (agentResults.policyAssistant && !agentResults.policyAssistant.error) {
    const pol = agentResults.policyAssistant;
    sections.push(`#### 📚 Welfare Scheme & Policy Guidance (${pol.scheme || 'Government Scheme'})\n- **Category:** ${pol.category || 'General Welfare'}\n- **Overview:** ${pol.description || ''}\n- **Eligibility Criteria:**\n${(pol.eligibility || []).map(e => `  • ${e}`).join("\n")}\n- **Key Benefits:**\n${(pol.benefits || []).map(b => `  • ${b}`).join("\n")}`);
  }

  // Document Management synthesis
  if (agentResults.documentManagement && !agentResults.documentManagement.error) {
    const doc = agentResults.documentManagement;
    sections.push(`#### 📄 Document Requirements & Checklist (${doc.service || 'Document Verification'})\n- **Readiness Score:** ${doc.readinessPercentage !== undefined ? doc.readinessPercentage + '%' : 'Checked'}\n- **Required Documents:**\n${(doc.requiredDocuments || doc.checklist || []).map(d => typeof d === 'string' ? `  • ${d}` : `  • ${d.document} (${d.status})`).join("\n")}\n- **Guidance:** ${doc.explanation || doc.tips || 'Ensure all photocopies are self-attested.'}`);
  }

  // Public Service Assistant synthesis
  if (agentResults.publicServiceAssistant && !agentResults.publicServiceAssistant.error) {
    const ps = agentResults.publicServiceAssistant;
    sections.push(`#### 🏛️ Public Service & Department Routing (${ps.service || 'Government Service'})\n- **Responsible Authority:** ${ps.department || 'Local Administration'}\n- **Application Office / Portal:** ${ps.office || 'Official e-District Portal'}\n- **Processing Time:** ${ps.processingTime || '15-30 days'}\n- **Application Steps:**\n${(ps.generalProcess || []).map((step, idx) => `  ${idx + 1}. ${step}`).join("\n")}`);
  }

  // Grievance Agent synthesis
  if (agentResults.grievance && !agentResults.grievance.error) {
    const gr = agentResults.grievance;
    sections.push(`#### 📝 Citizen Grievance Analysis\n- **Summary:** ${gr.summary || userQuery}\n- **Category:** ${gr.category || 'General'}\n- **Urgency Level:** **${gr.priority || 'Medium'}**\n- **Assigned Department:** ${gr.department || 'Municipal Office'}\n- **Action Plan:** ${gr.recommendedAction || 'Forwarded for inspection.'}`);
  }

  // Compliance Monitoring synthesis
  if (agentResults.complianceMonitoring && !agentResults.complianceMonitoring.error) {
    const cm = agentResults.complianceMonitoring;
    sections.push(`#### ⚖️ Regulatory & Compliance Evaluation\n- **Compliance Status:** **${cm.status || 'Verified'}** (Score: ${cm.score || 100}/100)\n- **Evaluation Category:** ${cm.applicableCategory || 'Process Standards'}\n- **Status Breakdown:** ${cm.explanation || 'All standard requirements evaluated.'}\n- **Recommended Next Step:** ${cm.recommendedAction || 'Proceed with application submission.'}`);
  }

  // Executive Decision Support synthesis
  if (agentResults.executiveDecisionSupport && !agentResults.executiveDecisionSupport.error) {
    const eds = agentResults.executiveDecisionSupport;
    sections.push(`#### 📊 Executive Decision Support & Data Insights\n- **Executive Summary:** ${eds.executiveSummary || ''}\n- **Priority Focus Areas:** ${(eds.priorityAreas || []).join(", ")}\n- **Strategic Insight:** ${eds.decisionSupportInsight || ''}\n- **Recommended Resource Interventions:**\n${(eds.recommendedActions || []).map(a => `  • ${a}`).join("\n")}`);
  }

  // Final Actionable Summary
  sections.push(`--- \n### 💡 Final Synthesized Conclusion & Action Steps\nBased on the combined analysis of our specialized AI agents, your request has been fully processed. Please follow the structured step-by-step guidance above to complete your application, submit missing documentation, or track your administrative complaint.`);

  return sections.join("\n\n");
}

/**
 * Optional Groq LLM-based intent, routing, and final response synthesis
 */
async function runWithAI(userQuery, selectedKeys, agentResults) {
  const Groq = require("groq-sdk");
  const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

  const prompt = `You are SmartGov Coordinator, the central AI orchestrator of a Digital Governance Multi-Agent System.
User Request: "${userQuery}"

The following specialized AI agents executed and produced these outputs:
${JSON.stringify(agentResults, null, 2)}

Provide a unified, highly professional, citizen-friendly synthesized response that seamlessly integrates all agent outputs into clear markdown sections with headers, bullet points, and immediate next steps. Respond in JSON format:
{
  "synthesizedResponse": "Complete markdown synthesized response string"
}`;

  const response = await client.chat.completions.create({
    model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.3,
    response_format: { type: "json_object" }
  });

  const parsed = JSON.parse(response.choices[0].message.content);
  return parsed.synthesizedResponse;
}

/**
 * Main Orchestrator Entrypoint
 */
async function run(input) {
  let userQuery = "";
  if (typeof input === "string") {
    userQuery = input;
  } else if (typeof input === "object" && input !== null) {
    userQuery = input.message || input.input || input.query || "";
  }

  if (!userQuery || userQuery.trim().length === 0) {
    throw new Error("Request query message is required.");
  }

  // 1. Intent Analysis & Dynamic Agent Selection
  const { selectedKeys, intent } = detectIntentAndAgents(userQuery);
  const selectedAgentNames = selectedKeys.map(k => AGENT_MAP[k].name);

  // 2. Build processing flow metadata for UI visualization
  const processingFlow = [
    { step: "Intent Analysis", status: "Completed", details: `Identified intent: "${intent}"` },
    { step: "Agent Selection", status: "Completed", agents: selectedAgentNames },
    { step: "Agent Execution", status: "Completed", details: `Executed ${selectedKeys.length} specialized agents` },
    { step: "Result Synthesis", status: "Completed", details: "Aggregated agent outputs into final response" }
  ];

  // 3. Execute selected worker agents
  const agentResults = await executeSelectedAgents(userQuery, selectedKeys);

  // 4. Synthesize results
  let finalResponse = "";
  if (process.env.GROQ_API_KEY) {
    try {
      finalResponse = await runWithAI(userQuery, selectedKeys, agentResults);
    } catch (err) {
      console.warn("Groq multi-agent synthesis failed, using rule-based synthesis engine:", err.message);
      finalResponse = synthesizeRuleBased(userQuery, intent, selectedKeys, agentResults);
    }
  } else {
    finalResponse = synthesizeRuleBased(userQuery, intent, selectedKeys, agentResults);
  }

  return {
    userQuery,
    intent,
    agentsUsed: selectedAgentNames,
    agentKeysUsed: selectedKeys,
    agentResults,
    finalResponse,
    processingFlow
  };
}

module.exports = {
  run,
  detectIntentAndAgents,
  executeSelectedAgents,
  synthesizeRuleBased,
  AGENT_MAP
};
