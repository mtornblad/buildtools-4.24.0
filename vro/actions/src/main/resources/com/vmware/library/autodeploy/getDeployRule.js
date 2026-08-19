/**
 * Retrieves deploy rule with specific name from Auto Deploy host.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host used for retrieving the deploy rule.
 * @param {string} ruleName - Name of the deploy rule to retrieve.
 *
 * @return {AutoDeploy:DeployRule}
 */
(function (adHost, ruleName) {
	if (adHost == null) {
		throw "Auto Deploy host can not be null!";
	}
	var deployRule = adHost.getDeployRule(ruleName);
	System.log("Deploy Rule " + deployRule.name + " retrieved successfully!");
	return deployRule;
});
