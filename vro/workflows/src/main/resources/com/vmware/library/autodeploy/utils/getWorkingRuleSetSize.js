/**
 * Gets the size of the rules in the working rule set.
 * @param {AutoDeploy:DeployRule} deployRule - Rule used to get the size of the working rule set.
 *
 * @return {number}
 */
(function (deployRule) {
	if (deployRule == null) {
		return 0;
	}
	var adHost = autoDeployManager.getAutoDeploy(deployRule.getHostUri());
	if (adHost == null) {
		throw "Unable to find Auto Deploy host for URI: " + deployRule.getHostUri();
	}
	return adHost.getWorkingRuleSetSize();
});
