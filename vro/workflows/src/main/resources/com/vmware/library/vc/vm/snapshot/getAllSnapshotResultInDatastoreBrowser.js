/**
 * @param {boolean} owner
 * @param {boolean} size
 * @param {boolean} type
 * @param {boolean} modif
 *
 * @return {Array/Any}
 */
(function (owner, size, type, modif) {
	var results = new Array();

	var fileQuery = new Array(new VcVmSnapshotFileQuery());

	var flags = new VcFileQueryFlags();
	flags.fileOwner=owner;
	flags.fileSize=size;
	flags.fileType=type;
	flags.modification=modif;

	var querySpec = new VcHostDatastoreBrowserSearchSpec();
	querySpec.details=flags;
	querySpec.query = fileQuery;

	var datastoreProp = new Properties() ;


	var datastores = VcPlugin.getAllDatastores();
	for each (var datastore in datastores){
		try{
			if(!datastoreProp.get(datastore.summary.url)){
				//System.log("---------------Datastore Name : " + datastore.name + " - VC Name : " + datastore.sdkConnection.id + " ---------------");
				var task = datastore.browser.searchDatastoreSubFolders_Task("[" + datastore.name + "]", querySpec);
				//var task = datastore.browser.searchDatastore_Task("[" + datastore.name + "]", querySpec);
				searchResults = System.getModule("com.vmware.library.vc.basic").vim3WaitTaskEnd(task,false,5);
				for (var i in searchResults) {
					results.push(searchResults[i]);
					//System.log(searchResults[i].folderPath);
				}
				datastoreProp.put(datastore.summary.url,datastore);
			}
		}catch(e){
			//System.warn(e);
		}
	}
	return results;
});
