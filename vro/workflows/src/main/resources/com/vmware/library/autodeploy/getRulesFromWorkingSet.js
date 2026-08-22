/**
 * Retrieves all deploy rules from a working rule set.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host used for retrieving all working rules.
 *
 * @return {Array/AutoDeploy:DeployRule}
 */
(function (adHost) {
	if (adHost == null) {
		throw "Auto Deploy host can not be null!";
	}
	var workingRules = adHost.getWorkingDeployRules();
	System.log("Working Deploy Rules of Auto Deploy host: " + adHost.name + " retrieved successfully");
	return workingRules;
});
