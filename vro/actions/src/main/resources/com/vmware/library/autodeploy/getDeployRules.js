/**
 * Retrieves all deploy rules from a specific Auto Deploy host.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host used for retrieving all deploy rules.
 *
 * @return {Array/AutoDeploy:DeployRule}
 */
(function (adHost) {
	if (adHost == null) {
		throw "Auto Deploy host can not be null!";
	}
	var rules = adHost.getDeployRules();
	System.log("Deploy Rules of Auto Deploy host: " + adHost.name + " retrieved successfully!");
	return rules;
});
