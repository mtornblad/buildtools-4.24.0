/**
 * Return all the datastores in a VC (the VC of the datastore entered in parameter) except the datastore entered in parameter
 * @param {VC:Datastore} datastore
 *
 * @return {Array/VC:Datastore}
 */
(function (datastore) {
	var datastores = new Array();
	var newDatastores = datastore.sdkConnection.getAllDatastores();

	for each(var d in newDatastores){
		if(d!=datastore && datastore.summary.accessible){
			datastores.push(d);
		}
	}
	return datastores;
});
