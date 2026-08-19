/**
 * Modifies image profile of a deploy rule.
 * @param {AutoDeploy:DeployRule} deployRule - Deploy rule to modify.
 * @param {AutoDeploy:SoftwareImageProfile} imageProfile - Image profile to use.
 *
 * @return {void}
 */
(function (deployRule, imageProfile) {
	if (deployRule == null) {
		throw "Deploy Rule can not be null!";
	}
	var serverUri = deployRule.getHostUri();
	System.log("Server URI: " + serverUri);
	var adHost = autoDeployManager.getAutoDeploy(serverUri);
	adHost.changeImageProfile(deployRule, imageProfile);
	System.log("The image profile of the rule has been changed!");
});
