const express = require("express");
const path = require("path");
const fs = require("fs");
const router = express.Router();

// POST /api/agents/:agentName
// Dynamically loads the agent module and calls run(input)
router.post("/:agentName", async (req, res) => {
  const { agentName } = req.params;
  const payload = req.body || {};

  // Extract input string or object
  const input = payload.message !== undefined ? payload.message : (payload.input !== undefined ? payload.input : payload);

  if (!input || (typeof input === "string" && input.trim().length === 0)) {
    return res.status(400).json({ error: "Input or message is required." });
  }

  if (typeof input === "string" && input.trim().length < 3) {
    return res.status(400).json({ error: "Please provide a valid query or description." });
  }

  // Resolve agent filepath (supports both `${agentName}Agent.js` and `${agentName}.js`)
  let agentPath = path.join(__dirname, "../agents", `${agentName}Agent.js`);
  if (!fs.existsSync(agentPath)) {
    agentPath = path.join(__dirname, "../agents", `${agentName}.js`);
  }

  try {
    const agent = require(agentPath);
    const result = await agent.run(input);

    // If agent result is already wrapped (like coordinator), send directly or merged
    if (result && result.finalResponse !== undefined) {
      return res.json({ success: true, agent: agentName, ...result });
    }

    res.json({ success: true, agent: agentName, result });
  } catch (err) {
    if (err.code === "MODULE_NOT_FOUND") {
      return res.status(404).json({ error: `Agent "${agentName}" is not available yet.` });
    }
    console.error(`Agent "${agentName}" error:`, err.message);
    res.status(500).json({ error: "The agent encountered an error processing your request." });
  }
});

module.exports = router;
