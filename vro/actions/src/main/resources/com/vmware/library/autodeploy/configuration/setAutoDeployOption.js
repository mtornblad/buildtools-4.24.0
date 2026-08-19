/**
 * Sets the value of an Auto Deploy global configuration option.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host for which to set a global configuration option.
 * @param {string} key - Key of the configuration option
 * @param {string} value - Value of the configuration option
 *
 * @return {void}
 */
(function (adHost, key, value) {
	if (adHost == null) {
		throw "Auto Deploy host can not be null!";
	}
	adHost.setDeployOption(key, value);
});
