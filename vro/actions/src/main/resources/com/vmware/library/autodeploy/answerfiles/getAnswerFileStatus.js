/**
 * Retrieves the answer file associated to a specific ESXi host.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host associated to the VC where the target ESXi host is assigned.
 * @param {AutoDeploy:AutoDeployItem} esxHost - ESXi host whose answer file to retrieve.
 *
 * @return {string}
 */
(function (adHost, esxHost) {
	if (adHost == null || esxHost == null) {
		return null;
	}
	System.log("Invoking Action 'Get Answer File status'...");
	return adHost.getAnswerFileStatus(esxHost);
});
