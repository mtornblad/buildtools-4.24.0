/**
 * Returns the size of the user input parameters of the answer file of a specific ESXi host.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host associated to the VC where the target ESXi host is assigned.
 * @param {VC:HostSystem} esxHost - ESXi host whose answer file to check.
 *
 * @return {number}
 */
(function (adHost, esxHost) {
	if (adHost == null || esxHost == null) {
		return null;
	}
	var answerFile = adHost.retrieveCachedAnswerFile(new AutoDeployItem(esxHost._getRef().type, esxHost._getRef().value));
	return answerFile.getUserInputParameters().length;
});
