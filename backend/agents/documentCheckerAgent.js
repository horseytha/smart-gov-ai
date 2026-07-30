/**
 * Document Checker Agent (Wrapper / Delegate to Document Management Agent)
 */
const documentManagementAgent = require("./documentManagementAgent");

module.exports = {
  run: (input) => documentManagementAgent.run(input)
};
