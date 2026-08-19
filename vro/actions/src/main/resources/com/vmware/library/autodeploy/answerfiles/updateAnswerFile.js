/**
 * Updates an answer file.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host associated to the VC where the target ESXi host is registered.
 * @param {AutoDeploy:AutoDeployItem} esxHost - ESXi host whose answer file to update.
 * @param {string} xmlAnswerFile - The content of the answer file.
 *
 * @return {AutoDeploy:ADAnswerFile}
 */
(function (adHost, esxHost, xmlAnswerFile) {
	return adHost.updateAnswerFile(esxHost, xmlAnswerFile);
});
