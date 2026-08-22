/**
 * Activates a deploy rule by adding the rule to both the working and the active rule set.
 * @param {AutoDeploy:DeployRule} deployRule - Rule to activate.
 * @param {number} position - Position in the rule set where the rule will be inserted.
 *
 * @return {void}
 */
(function (deployRule, position) {
	if (deployRule == null) {
		throw "Deploy Rule can not be null!";
	}
	if (isNaN(position) || !isIntegerNumber(position)) {
		throw "Invalid position provided: " + position;
	}
	var adHost = autoDeployManager.getAutoDeploy(deployRule.getHostUri());
	if (adHost == null) {
		throw "Unable to find Auto Deploy host for URI: " + deployRule.getHostUri();
	}
	adHost.activateDeployRule(deployRule, position);
	System.log("Deploy Rule '" + deployRule.name + "'has been activated!");


	function isIntegerNumber(n) {
		if ((n % 1) == 0) {
			return true;
		}
		return false;
	}
});
