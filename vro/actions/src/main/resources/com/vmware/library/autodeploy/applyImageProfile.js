/**
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host to use
 * @param {Array/AutoDeploy:AutoDeployItem} esxHosts - ESXi hosts to use
 * @param {AutoDeploy:SoftwareImageProfile} imageProfile - Image profile to use
 *
 * @return {void}
 */
(function (adHost, esxHosts, imageProfile) {
	if (adHost == null) {
	 throw "Auto Deploy host can not be null!";
	}
	System.log("Invoking Action 'Apply Image Profile'...");
	return adHost.applyImageProfile(esxHosts , imageProfile);
	System.log("Image profile applied successfully!");
});
