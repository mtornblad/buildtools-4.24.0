/**
 * Get all VMs in a datacenter
 * @param {VC:Datacenter} datacenter
 *
 * @return {Array/VC:VirtualMachine}
 */
(function (datacenter) {
	var vms = System.getModule("com.vmware.library.vc.folder").getAllVirtualMachinesByFolderIncludingSubFolders(datacenter.vmFolder);
	return vms;
});
