/**
 * Get datacenter for a datastore
 * @param {VC:Datastore} datastore
 *
 * @return {VC:Datacenter}
 */
(function (datastore) {
	var hosts = datastore.host;
	for(var i in hosts){
		var host = VcPlugin.convertToVimManagedObject(datastore, hosts[i].key);
		var parent = host.parent;
		while(!(parent instanceof VcDatacenter)){
			parent = parent.parent;
		}
		return parent;
	}
});
