/**
 * Validates content of answer file.
 * @param {string} xmlAnswerFileContent - Answer file as XML.
 *
 * @return {string}
 */
(function (xmlAnswerFileContent) {
	if (autoDeployManager.isAnswerFileContentValid(xmlAnswerFileContent)) {
		return "true";
	} else {
		return "false";
	}
});
