/**
 * Edits a deploy rule on a specific Auto Deploy host.
 * @param {AutoDeploy:DeployRule} rule - Deploy rule to update.
 * @param {string} ruleName - New rule name of the rule.
 * @param {boolean} changedPxeProfile - Shows if to change the PXE profile.
 * @param {AutoDeploy:SoftwareImageProfile} imageProfile - Image profile used to update the rule.
 * @param {boolean} changedHostProfile - Shows if to change the host profile.
 * @param {AutoDeploy:ADHostProfile} hostProfile - Host profile used to update the rule.
 * @param {boolean} changedLocation - Shows if to change the location.
 * @param {AutoDeploy:AutoDeployItem} locationItem - VC inventory location where the ESXi host will be registered.
 * @param {string} pattern - Rule pattern to use.
 *
 * @return {AutoDeploy:DeployRule}
 */
(function (rule, ruleName, changedPxeProfile, imageProfile, changedHostProfile, hostProfile, changedLocation, locationItem, pattern) {
	if (rule == null) {
		throw "Deploy Rule can not be null!";
	}
	var serverUri = rule.getHostUri();
	System.log("Server URI: " + serverUri);
	var adHost = autoDeployManager.getAutoDeploy(serverUri);
	var updatedRule = adHost.editDeployRule(rule, ruleName, changedPxeProfile, imageProfile, changedHostProfile, hostProfile, changedLocation, locationItem, pattern);
	System.log("The rule has been updated!");
	return updatedRule;
});
