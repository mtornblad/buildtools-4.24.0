/**
 * Retrieves the answer file associated to a specific ESXi host.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host associated to the VC where the target ESXi host is assigned.
 * @param {VC:HostSystem} esxHost - ESXi host whose answer file to retrieve.
 *
 * @return {string}
 */
(function (adHost, esxHost) {
	if (adHost == null || esxHost == null) {
		return null;
	}
	System.log("Invoking Action 'Get Answer File as XML'...");
	var targetEsxHost = new AutoDeployItem(esxHost._getRef().type, esxHost._getRef().value);
	return adHost.getXmlAnswerFile(targetEsxHost);
});
