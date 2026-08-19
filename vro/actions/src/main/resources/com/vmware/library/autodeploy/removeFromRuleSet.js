/**
 * Removes a deploy rule from a rule set.
 * @param {AutoDeploy:DeployRule} deployRule - Deploy rule to remove.
 * @param {boolean} activate - True if to apply on active rule set.
 *
 * @return {void}
 */
(function (deployRule, activate) {
	if (deployRule == null) {
		throw "Deploy Rule can not be null!";
	}
	var adHost = autoDeployManager.getAutoDeploy(deployRule.getHostUri());
	if (adHost == null) {
		throw "Unable to find Auto Deploy host for URI: " + deployRule.getHostUri();
	}
	adHost.removeFromRuleSet(deployRule, activate);
});
