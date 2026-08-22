/**
 * 
 * 		Get all VMDK files on a datastore (using API to browse the datastore directly)
 * @param {VC:Datastore} datastore
 *
 * @return {Array/string}
 */
(function (datastore) {
    var result = new Array();
    var fileQuery = new Array(new VcVmDiskFileQuery());
    var querySpec = new VcHostDatastoreBrowserSearchSpec();
    querySpec.query = fileQuery;

    var task = datastore.browser.searchDatastoreSubFolders_Task("[" + datastore.name + "]", querySpec);
    var searchResults = System.getModule("com.vmware.library.vc.basic").vim3WaitTaskEnd(task,false,5);

    var folderPath;
    for (var i in searchResults) {
    	for (var j in searchResults[i].file) {
            folderPath = searchResults[i].folderPath;
            folderPath = folderPath.charAt(folderPath.length - 1) === '/' ? folderPath : folderPath + '/';
            result.push(folderPath + searchResults[i].file[j].path);
        }
    }

    return result;
});
