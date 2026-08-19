/**
 * Modifies a deploy rule with a vCenter Server inventory location.
 * @param {AutoDeploy:DeployRule} deployRule - Deploy rule to use.
 * @param {AutoDeploy:AutoDeployItem} locationItem - vCenter Server inventory location.
 *
 * @return {void}
 */
(function (deployRule, locationItem) {
	if (deployRule == null) {
		throw "Deploy Rule can not be null!";
	}
	var serverUri = deployRule.getHostUri();
	System.log("Server URI: " + serverUri);
	var adHost = autoDeployManager.getAutoDeploy(serverUri);
	adHost.changeRuleLocation(deployRule, locationItem);
	System.log("The location of the rule has been changed!");
});
