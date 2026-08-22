/**
 * Updates a non editable deploy rule on a specific Auto Deploy host.
 * @param {AutoDeploy:DeployRule} rule - Deploy rule to update.
 * @param {string} ruleName - New rule name of the rule.
 * @param {boolean} changedPxeProfile - Shows if to change the PXE profile.
 * @param {AutoDeploy:SoftwareImageProfile} imageProfile - Image profile to use.
 * @param {boolean} changedHostProfile - Shows if to change the host profile.
 * @param {AutoDeploy:ADHostProfile} hostProfile - Host profile to use.
 * @param {boolean} changedLocation - Shows if to change the location.
 * @param {AutoDeploy:AutoDeployItem} locationItem - VC inventory location where to register the ESXi host.
 * @param {string} pattern - Rule pattern to use.
 * @param {boolean} activate - Shows if to active the new created rule.
 * @param {boolean} updateSets - Shows if to update the rule sets.
 *
 * @return {AutoDeploy:DeployRule}
 */
(function (rule, ruleName, changedPxeProfile, imageProfile, changedHostProfile, hostProfile, changedLocation, locationItem, pattern, activate, updateSets) {
	if (rule == null) {
		throw "Deploy Rule can not be null!";
	}
	var serverUri = rule.getHostUri();
	System.log("Server URI: " + serverUri);
	var adHost = autoDeployManager.getAutoDeploy(serverUri);
	var copiedRule = adHost.copyDeployRule(rule, ruleName, changedPxeProfile, imageProfile, changedHostProfile, hostProfile,
	 changedLocation, locationItem, pattern, updateSets, activate);
	System.log("The rule has been copied!");
	return copiedRule;
});
