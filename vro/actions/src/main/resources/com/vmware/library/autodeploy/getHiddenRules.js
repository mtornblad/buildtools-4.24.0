/**
 * Retrieves all hidden rules from a specific Auto Deploy host.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host used for retrieving all hidden rules.
 *
 * @return {Array/AutoDeploy:DeployRule}
 */
(function (adHost) {
	if (adHost == null) {
		throw "Auto Deploy host can not be null!";
	}
	var hiddenRules = adHost.getHiddenRules();
	System.log("Hidden Rules of Auto Deploy host: " + adHost.name + " retrieved successfully!");
	return hiddenRules;
});
