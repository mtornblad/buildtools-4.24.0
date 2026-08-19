/**
 * Uploads a file to an existing folder on specific datastore .
 * @param {VC:Datacenter} datacenter - Datacenter to use when uploading file.
 * @param {VC:Datastore} datastore - Datastore to use when uploading file.
 * @param {string} srcFilePath - Source file path
 * @param {string} destFilePath - Destination file path
 *
 * @return {void}
 */
(function (datacenter, datastore, srcFilePath, destFilePath) {
	System.log("Uploading file: " + srcFilePath + " to datastore: " + datastore.name);

	var vcHost = datastore.sdkConnection;
	var fileManager = vcHost.fileManager;
	try {
		var isUploaded = fileManager.uploadFileToDatastore(datacenter, datastore, srcFilePath, destFilePath);
		if (isUploaded) {
			System.log("Uploading finished successfully.");
		} else {
			System.log("Uploading failed.");
			throw "Failed to upload the file: " + srcFilePath;
		}
	} catch (err) {
		System.log("Uploading failed. Reason: " + err);
		throw "Failed to upload the file: " + srcFilePath + " Reason: " + err;
	}


});
