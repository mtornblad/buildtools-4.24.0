/**
 * Updates an answer file from a XML file.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host associated to the VC where the target ESXi host is registered.
 * @param {AutoDeploy:AutoDeployItem} esxHost - ESXi host whose answer file to update.
 * @param {MimeAttachment} fileAttachment - The content of the answer file as XML file.
 *
 * @return {AutoDeploy:ADAnswerFile}
 */
(function (adHost, esxHost, fileAttachment) {
	return adHost.updateAnswerFileFromFile(esxHost, fileAttachment);
});
