/**
 * Creates an answer file associated to a specific ESXi host.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy host associated to the VC where the target ESXi host is assigned.
 * @param {AutoDeploy:AutoDeployItem} esxHost - ESXi host whose answer file to create.
 * @param {Array/AutoDeploy:UserInputParameter} userInputs - The content of the answer file
 *
 * @return {AutoDeploy:ADAnswerFile}
 */
(function (adHost, esxHost, userInputs) {
	if (adHost == null) {
	 throw "Auto Deploy host can not be null";
	}
	System.log("Invoking Action 'Create Answer File'...");
	return adHost.createAnswerFile(esxHost, userInputs);
});
