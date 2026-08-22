/**
 * Retrieves all rules that apply to a host.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host associated to the VC where the target ESXi host is registered.
 * @param {AutoDeploy:AutoDeployItem} esxHost - ESXi host to test for compliance.
 * @param {string} ruleSetType - Rule set type
 *
 * @return {Array/AutoDeploy:CheckItemResult}
 */
(function (adHost, esxHost, ruleSetType) {
	if (adHost == null) {
	 throw "Auto Deploy host can not be null!";
	}
	System.log("Invoking Action 'Test rule set compliance' for rule set type: " + ruleSetType);
	return adHost.testRuleSetCompliance(esxHost, ruleSetType);
});
