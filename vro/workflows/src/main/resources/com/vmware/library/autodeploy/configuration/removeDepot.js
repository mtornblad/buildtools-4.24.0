/**
 * Removes a public depot.
 * @param {AutoDeploy:SoftwareDepot} depot - Depot to remove.
 *
 * @return {void}
 */
(function (depot) {
	autoDeployManager.removeSoftwareDepot(depot);
	System.log("Depot '" + depot.depotName + "' has been removed successfully!");
});
