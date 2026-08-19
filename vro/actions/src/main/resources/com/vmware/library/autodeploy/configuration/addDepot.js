/**
 * Adds a public depot.
 * @param {string} depotName - Name of the public depot
 * @param {string} depotURL - URL of the public depot
 *
 * @return {AutoDeploy:SoftwareDepot}
 */
(function (depotName, depotURL) {
	var depot = autoDeployManager.addSoftwareDepot(depotName, depotURL);
	System.log("Depot has been added successfully!");
	return depot;
});
