/**
 * Deletes the specified files from the datastore. If a valid virtual disk file is specified, then all the components of the virtual disk are deleted.
 * @param {VC:Datastore} datastore
 * @param {string} filePath
 *
 * @return {void}
 */
(function (datastore, filePath) {
	try {
		if (datastore == null) {
			throw "datastore parameter cannot be null";
		}
		if (filePath[0] != "[") {
			filePath = "[" + datastore.name + "] " + filePath;
		}
		datastore.browser.deleteFile(filePath);
	}
	catch (e) {
		System.error("Error when deleting file " + filePath + ": " + e);
		Server.error("Error when deleting file " + filePath, e);
		throw e;
	}
});
