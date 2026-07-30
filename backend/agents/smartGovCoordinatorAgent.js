/**
 * SmartGov Coordinator Agent (Delegate to smartGovCoordinator)
 */
const smartGovCoordinator = require("./smartGovCoordinator");

module.exports = {
  run: (input) => smartGovCoordinator.run(input)
};
