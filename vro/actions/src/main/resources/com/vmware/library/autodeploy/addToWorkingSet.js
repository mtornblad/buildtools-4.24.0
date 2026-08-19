/**
 * Adds a rule to the working rule set.
 * .
 * @param {AutoDeploy:DeployRule} deployRule - Deploy rule to add to the working rule set.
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
	if (position == null) {
		// set the position to very big value so that we can be sure it will be the last one
		position = 10000;
	}
	adHost.addToWorkingSet(deployRule, position);
	System.log("Deploy Rule '" + deployRule.name + "' has been added to the working rule set!");


	function isIntegerNumber(n) {
		if ((n % 1) == 0) {
			return true;
		}
		return false;
	}
});
