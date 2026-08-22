/**
 * Activates all rules from  the working rule set.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host used for activating of working rule set.
 *
 * @return {void}
 */
(function (adHost) {
	if (adHost == null) {
		throw "Auto Deploy host can not be null!";
	}
	adHost.activateWorkingSet();
	System.log("Working rule set of host: '" + adHost.name + "' have been activated!");
});
