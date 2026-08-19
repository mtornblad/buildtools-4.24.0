/**
 * Gets Auto Deploy host for a specific rule.
 * @param {AutoDeploy:DeployRule} rule - The rule whose Auto Deploy host is retrieved.
 *
 * @return {AutoDeploy:AutoDeploy}
 */
(function (rule) {
	if (rule == null) {
		return null;
	}
	var serverUri = rule.getHostUri();
	System.log("Server URI: " + serverUri);
	var adHost = autoDeployManager.getAutoDeploy(serverUri);
	return adHost;
});
