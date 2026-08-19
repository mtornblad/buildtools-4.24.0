/**
 * Remediates a specified ESXi host to use the revised active rule set.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host associated to the VC where the target ESXi host is registered.
 * @param {AutoDeploy:AutoDeployItem} esxHost - ESXi host to remediate.
 *
 * @return {void}
 */
(function (adHost, esxHost) {
	if (adHost == null) {
	 throw "Auto Deploy host can not be null!";
	}
	System.log("Invoking Action 'Repair active rule set compliance'...");
	return adHost.repairRuleSetCompliance(esxHost);
	System.log("Active rule set compliance repaired successfully!");
});
