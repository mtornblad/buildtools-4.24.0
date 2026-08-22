/**
 * Return all VMs of a ComputeResource (non cluster)
 * @param {VC:ComputeResource} cluster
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
			for (var index in pools) {
				if (pools[index] != null)
					getVMsOfPool(pools[index]);
			}
		}
	}
});
