/**
 * Creates a new deploy rule.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host used for creating the new rule.
 * @param {string} ruleName - Name of the new deploy rule.
 * @param {AutoDeploy:SoftwareImageProfile} imageProfile - Image profile used in the rule.
 * @param {AutoDeploy:ADHostProfile} hostProfile - Host profile used in the rule.
 * @param {AutoDeploy:AutoDeployItem} locationItem - VC inventory location where the ESXi host will be registered.
 * @param {string} pattern - Pattern of the new rule.
 *
 * @return {AutoDeploy:DeployRule}
 */
(function (adHost, ruleName, imageProfile, hostProfile, locationItem, pattern) {
	if (adHost == null) {
		throw "Auto Deploy host can not be null!";
	}
	System.log("Calling createDeployRule on Auto Deploy host...");
	var deployRule = adHost.createDeployRule(ruleName, imageProfile, hostProfile, locationItem, pattern);
	System.log("The rule has been created!");
	return deployRule;
});
