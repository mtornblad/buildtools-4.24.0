/**
 * Shows if the deploy rule is part of the working rule set.
 * @param {AutoDeploy:DeployRule} deployRule - Deploy rule to check.
 *
 * @return {boolean}
 */
(function (deployRule) {
	if (deployRule == null) {
		return false;
	}
	var adHost = autoDeployManager.getAutoDeploy(deployRule.getHostUri());
	if (adHost == null) {
		throw "Unable to find Auto Deploy host for URI: " + deployRule.getHostUri();
	}
	return adHost.isWorkingRule(deployRule);
});
