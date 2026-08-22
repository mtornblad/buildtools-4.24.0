/**
 * Retrieves all active rules from an active rule set.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host used for retrieving all active rules.
 *
 * @return {Array/AutoDeploy:DeployRule}
 */
(function (adHost) {
	if (adHost == null) {
		throw "Auto Deploy host can not be null!";
	}
	var activeRules = adHost.getActiveDeployRules();
	System.log("Active Deploy Rules of Auto Deploy host: " + adHost.name + " retrieved successfully!");
	return activeRules;
});
