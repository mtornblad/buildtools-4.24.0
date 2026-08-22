/**
 * Modifies a deploy rule with a host profile.
 * @param {AutoDeploy:DeployRule} deployRule - Deploy rule to modify.
 * @param {AutoDeploy:ADHostProfile} hostProfile - Host profile to use.
 *
 * @return {void}
 */
(function (deployRule, hostProfile) {
	if (deployRule == null) {
		throw "Deploy Rule can not be null!";
	}
	var serverUri = deployRule.getHostUri();
	System.log("Server URI: " + serverUri);
	var adHost = autoDeployManager.getAutoDeploy(serverUri);
	adHost.changeHostProfile(deployRule, hostProfile);
	System.log("The host profile of the rule has been changed!");
});
