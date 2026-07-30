/**
 * Scheme Finder Agent (Wrapper / Delegate to Policy Assistant Agent)
 */
const policyAssistantAgent = require("./policyAssistantAgent");

module.exports = {
  run: (input) => policyAssistantAgent.run(input)
};
