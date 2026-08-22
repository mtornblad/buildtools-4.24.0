/**
 * Retrun available network for a resource pool, a host (if cluster is null) or for a vm (if cluster and host are null).
 * Used for the networks list in the clone presentations.
 * 
 * If called with a parameter of the wrong type (and not null), this action might return an "undefined" value.
 * @param {VC:ResourcePool} pool
 * @param {VC:HostSystem} host
 * @param {VC:VirtualMachine} vm
 *
 * @return {Array/VC:Network}
 */
(function (pool, host, vm) {
	if (pool != null) {
		var parent = pool.parent;
		while (! (parent instanceof VcClusterComputeResource || parent instanceof VcComputeResource)) {
			parent = parent.parent;
		}
		return parent.network;
	}
	if (host != null) {
		return host.network;
	}
	if (vm != null) {
		return System.getModule("com.vmware.library.vc.network").getNetworksForVimHost(vm.vimHost);
	}
});
