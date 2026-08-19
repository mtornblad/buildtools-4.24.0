/**
 * Updates already configured depot.
 * @param {AutoDeploy:SoftwareDepot} depot - The depot to update.
 * @param {string} depotName - The new name of the depot.
 * @param {string} depotURL - The new URL of the depot.
 *
 * @return {AutoDeploy:SoftwareDepot}
 */
(function (depot, depotName, depotURL) {
	var updatedDepot = autoDeployManager.updateSoftwareDepot(depot, depotName, depotURL);
	System.log("Depot '" + depot.depotName + "' has been updated successfully!");
	return updatedDepot;
});
