/**
 * Get all VMs in a cluster
 * @param {VC:ClusterComputeResource} cluster
 *
 * @return {Array/VC:VirtualMachine}
 */
(function (cluster) {
	var vms = new Array();
	getVMsOfPool(cluster.resourcePool);
	return vms;


	function getVMsOfPool(pool) {
		vms = vms.concat(pool.vm);
		var pools = pool.resourcePool;
		if (pools != null) {
			for (index in pools) {
				if (pools[index] != null)
					getVMsOfPool(pools[index]);
			}
		}
	}
});
