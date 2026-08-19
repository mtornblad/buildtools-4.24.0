/**
 * Retrieves the answer file associated to a specific ESXi host indentified by a rule.
 * @param {AutoDeploy:DeployRule} deployRule - Deploy rule used for indentifying the Auto Deploy host.
 * @param {VC:HostSystem} esxHost - ESXi host whose answer file to retrieve.
 *
 * @return {string}
 */
(function (deployRule, esxHost) {
	if (deployRule == null || esxHost == null) {
		return null;
	}
	System.log("Invoking Action 'Get Answer File as XML'...");
	var targetEsxHost = new AutoDeployItem(esxHost._getRef().type, esxHost._getRef().value);
	var adHost = autoDeployManager.getAutoDeploy(deployRule.getHostUri());
	return adHost.getXmlAnswerFile(targetEsxHost);
});
