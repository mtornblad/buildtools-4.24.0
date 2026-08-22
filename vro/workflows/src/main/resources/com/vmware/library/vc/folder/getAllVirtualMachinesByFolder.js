/**
 * Get all VMs in a folder without checking authorization
 * @param {VC:VmFolder} vmFolder
 *
 * @return {Array/VC:VirtualMachine}
 */
(function (vmFolder) {
	if(!vmFolder){
		throw "UndefinedParameter: vmFolder mandatory input is not defined.";
	}
	return vmFolder.vm;
});
