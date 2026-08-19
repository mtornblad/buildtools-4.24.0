/**
 * Gets possible position for inserting a new rule in the working rule set.
 * @param {AutoDeploy:DeployRule} deployRule - Rule used to get the possible positions in the working rule set for inserting a new rule.
 *
 * @return {Array/number}
 */
(function (deployRule) {
	if (deployRule == null) {
		return null;
	}
	var adHost = autoDeployManager.getAutoDeploy(deployRule.getHostUri());
	if (adHost == null) {
		throw "Unable to find Auto Deploy host for URI: " + deployRule.getHostUri();
	}
	var ruleSize = adHost.getWorkingRuleSetSize();
	var positionArray = new Array();
	for(var i = 0; i <= ruleSize; i++) {
		positionArray.push(i);
	}

	return positionArray;
});
