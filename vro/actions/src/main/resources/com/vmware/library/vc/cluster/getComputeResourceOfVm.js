/**
 * Return the ComputeResource or ClusterComputeResource of a VM
 * @param {VC:VirtualMachine} vm
 *
 * @return {Any}
 */
(function (vm) {
	var parent = vm.resourcePool;
	while (parent != null && ! (parent instanceof VcClusterComputeResource) && ! (parent instanceof VcComputeResource)) {
		parent = parent.parent;
	}
	return parent;
});
