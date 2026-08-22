/**
 * Retrieves all rules that apply to a host.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host associated to the VC where the target ESXi host is registered.
 * @param {AutoDeploy:AutoDeployItem} esxHost - ESXi host for which all matching rules are retrieved.
 * @param {string} ruleSetType - Rule set type
 *
 * @return {Array/AutoDeploy:DeployRule}
 */
(function (adHost, esxHost, ruleSetType) {
	if (adHost == null) {
	 throw "Auto Deploy host can not be null!";
	}
	System.log("Invoking Action 'Get host matching rules' for rule set type: " + ruleSetType);
	return adHost.getHostMatchingRules(esxHost, ruleSetType);
});
