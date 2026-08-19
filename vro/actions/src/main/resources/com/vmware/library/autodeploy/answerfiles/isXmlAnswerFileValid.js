/**
 * Validates content of the answer file.
 * @param {MimeAttachment} xmlAnswerFile - Answer file as XML file.
 *
 * @return {string}
 */
(function (xmlAnswerFile) {
	if (autoDeployManager.isAnswerFileValid(xmlAnswerFile)) {
		return "true";
	} else {
		return "false";
	}
});
