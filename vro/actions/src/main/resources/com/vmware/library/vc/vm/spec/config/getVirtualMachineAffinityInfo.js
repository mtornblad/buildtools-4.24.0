/**
 * Allow to create a VirtualMachineAffinityInfo
 * Specification of scheduling affinity. 
 * Scheduling affinity is used for explicitly specifying which processors or NUMA nodes may be used by a virtual machine. 
 * 
 * 
 * @param {Array/number} affinitySet - List of nodes (processors for CPU, NUMA nodes for memory) that may be used by the virtual machine. If the array is empty when modifying the affinity setting, then any existing affinity is removed.
 *
 * @return {Any}
 */
(function (affinitySet) {
	var infos = new VcVirtualMachineAffinityInfo();
	if (affinitySet != null) {
		infos.affinitySet = affinitySet;
	}
	return infos;
});
