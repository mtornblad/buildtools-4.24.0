/**
 * Return all available Datastore on host and pool (sum of each). If host and pool are null, return the available datastore to relocate the vm (in fact, all datastore in the same Virtual Center)
 * @param {VC:HostSystem} host
 * @param {VC:ResourcePool} pool
 * @param {VC:VirtualMachine} vm
 *
 * @return {Array/VC:Datastore}
 */
(function (host, pool, vm) {
	var result = new Array();
	var keys = new Properties();
	if (host == null && pool == null) {
		result = System.getModule("com.vmware.library.vc.datastore").getAllDatastoreOnVimHost(vm.sdkConnection);
	}
	else {
		if (host != null) {
			addDatastore(host.datastore);
		}
		if (pool != null) {
			computeResource = pool.parent;
			while ( ! ((computeResource instanceof VcClusterComputeResource) || (computeResource instanceof VcComputeResource))) {
				computeResource = computeResource.parent;
			}
			addDatastore(computeResource.datastore);
		}
	}
	return result;



	function addDatastore(datastores) {
		for (var i in datastores) {
			if (keys.get(datastores[i].sdkId) == null) {
				keys.put(datastores[i].sdkId, datastores[i].sdkId);
				result.push(datastores[i]);
			}
		}
	}
});
