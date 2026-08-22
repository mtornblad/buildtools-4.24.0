/**
 * Clears all inputs from the answer file associated to a specific host.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host associated to the VC where the target ESXi host is assigned.
 * @param {AutoDeploy:AutoDeployItem} esxHost - ESXi host whose answer file to clear.
 *
 * @return {void}
 */
(function (adHost, esxHost) {
	if (adHost == null) {
	 throw "Auto Deploy host can not be null";
	}
	System.log("Invoking Action 'Clear Answer File'...");
	adHost.clearAnswerFile(esxHost);
	System.log("Answer File of host: " + adHost.name + " cleared successfully!");
});
