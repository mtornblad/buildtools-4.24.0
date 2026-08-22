/**
 * Removes an Auto Deploy host.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host to remove.
 *
 * @return {void}
 */
(function (adHost) {
	if (adHost == null) {
		throw "AutoDeploy host can not be null!";
	}
	autoDeployManager.removeAutoDeployHost(adHost);
	System.log("AutoDeploy host '" + adHost.name + "' has been removed");
});
