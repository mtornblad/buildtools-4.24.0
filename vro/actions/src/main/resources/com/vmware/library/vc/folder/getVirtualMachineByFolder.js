/**
 * Get all VMs in a folder that are authorized for the current user.
 * @param {VC:VmFolder} vmFolder
 *
 * @return {Array/VC:VirtualMachine}
 */
(function (vmFolder) {
	if(!vmFolder){
		throw "UndefinedParameter: vmFolder mandatory input is not defined.";
	}
	return System.filterAuthorized(vmFolder.vm);
});
