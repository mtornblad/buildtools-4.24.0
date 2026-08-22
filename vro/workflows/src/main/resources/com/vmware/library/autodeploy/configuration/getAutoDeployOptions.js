/**
 * Gets Auto Deploy global configuration options.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host for which to retrieve the global configuration options.
 *
 * @return {Properties}
 */
(function (adHost) {
	if (adHost == null) {
		throw "Auto Deploy host can not be null!";
	}
	return adHost.getDeployOptions();
});
