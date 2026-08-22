/**
 * Get all VMs in a resource pool
 * @param {VC:ResourcePool} resourcePool
 *
 * @return {Array/VC:VirtualMachine}
 */
(function (resourcePool) {
	var vms = new Array();
	getVMsOfPool(resourcePool);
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
