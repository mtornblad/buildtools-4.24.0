/**
 * Shows if user inputs at a specified index exist.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host associated to the VC where the target ESXi host is assigned.
 * @param {VC:HostSystem} esxHost - ESXi host whose answer file to check.
 * @param {number} userInputIndex - Index of user input parameter to check.
 *
 * @return {boolean}
 */
(function (adHost, esxHost, userInputIndex) {
	if (adHost == null || esxHost == null) {
		return null;
	}
	var answerFile = adHost.retrieveCachedAnswerFile(new AutoDeployItem(esxHost._getRef().type, esxHost._getRef().value));
	var inputs = answerFile.getUserInputParameters();
	if (userInputIndex > 0 && userInputIndex < inputs.length) {
		return true;
	} else {
		return false;
	}
});
