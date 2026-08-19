/**
 * Gets attributes of a specified ESXi host which are used when the Auto Deploy server evaluates the rules.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host associated to the VC where the target ESXi host is registered.
 * @param {AutoDeploy:AutoDeployItem} esxHost - ESXi host whose attributes are retrieved.
 *
 * @return {Properties}
 */
(function (adHost, esxHost) {
	if (adHost == null) {
	 throw "Auto Deploy host can not be null";
	}
	System.log("Invoking Action 'Get host attributes'...");
	return adHost.retrieveHostAttributes(esxHost);
});
