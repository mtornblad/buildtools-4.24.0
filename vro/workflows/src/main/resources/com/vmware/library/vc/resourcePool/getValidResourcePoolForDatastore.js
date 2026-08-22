/**
 * Get valid resourcePools for a datastore
 * @param {VC:Datastore} datastore
 *
 * @return {Array/VC:ResourcePool}
 */
(function (datastore) {
	var hosts = datastore.host;
	var resourcePools = new Array();
	for(var i in hosts){
		var host = VcPlugin.convertToVimManagedObject(datastore , hosts[i].key);
		var parent = host.parent;
		while (! (parent instanceof VcComputeResource || parent instanceof VcClusterComputeResource)){
			parent = parent.parent;
		}
		
		var pool = parent.resourcePool;
		resourcePools.push(pool);
		var childs = System.getModule("com.vmware.library.vc.resourcePool").getAllChildResourcePool(pool);
		for(var j in childs){
			resourcePools.push(childs[j]);
		}
	}

	return resourcePools;


});
