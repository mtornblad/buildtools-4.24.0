/**
 * Return all the datastores valid for the conversion of thick provioned disk to thin provisioned
 * @param {VC:Datastore} datastore
 * @param {Array/VC:VirtualMachine} vms
 *
 * @return {Array/VC:Datastore}
 */
(function (datastore, vms) {
	var datastores = new Array();
	var newDatastores = datastore.sdkConnection.getAllDatastores();

	for each(var d in newDatastores){
		if(d!=datastore && datastore.summary.accessible){
			datastores.push(d);
		}
	}
	var prop = new Properties();
	for each(var vm in vms){
		var host = VcPlugin.convertToVimManagedObject(vm , vm.runtime.host);
		var datastoresOfVM = host.datastore;
		for each(var datastoreOfVM in datastoresOfVM){
			var ds = VcPlugin.convertToVimManagedObject(vm , datastoreOfVM);
			prop.put(ds.id,ds);
		}
	}
	 var finalDatastores = new Array();
	for each(var dd in datastores){
		if(prop.get(dd.id)){
			finalDatastores.push(dd);
		}
	}

	return finalDatastores;
});
