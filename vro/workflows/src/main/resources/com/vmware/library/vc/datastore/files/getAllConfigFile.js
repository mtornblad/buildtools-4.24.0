/**
 * Get all VMX files on a datastore (using API to browse the datastore directly)
 * @param {VC:Datastore} datastore
 *
 * @return {Array/string}
 */
(function (datastore) {
	var result = new Array();
	var fileQuery = new Array(new VcVmConfigFileQuery());
	var querySpec = new VcHostDatastoreBrowserSearchSpec();
	querySpec.query = fileQuery;

	var task = datastore.browser.searchDatastoreSubFolders_Task("[" + datastore.name + "]", querySpec);
	var searchResults = System.getModule("com.vmware.library.vc.basic").vim3WaitTaskEnd(task,false,5);

	var folderPath;
	if (searchResults != null) {
		for (var i in searchResults) {
			if (searchResults[i].file != null) {
				for (var j in searchResults[i].file) {
					folderPath = searchResults[i].folderPath;
					folderPath = folderPath.charAt(folderPath.length - 1) === '/' ? folderPath : folderPath + '/';
					result.push(folderPath + searchResults[i].file[j].path);
				}
			}
		}
	}
	return result;
});
