/**
 * Deletes a deploy rule from a specific Auto Deploy host.
 * @param {AutoDeploy:DeployRule} deployRule - The deploy rule to delete.
 *
 * @return {void}
 */
(function (deployRule) {
	if (deployRule == null) {
		throw "Deploy Rule can not be null!";
	}
	var adHost = autoDeployManager.getAutoDeploy(deployRule.getHostUri());
	if (adHost == null) {
		throw "Unable to find Auto Deploy host for URI: " + deployRule.getHostUri();
	}
	var removedRule = adHost.deleteDeployRule(deployRule);
	System.log("Deploy Rule '" + deployRule.name + "'has been deleted!");
	return removedRule;
});
