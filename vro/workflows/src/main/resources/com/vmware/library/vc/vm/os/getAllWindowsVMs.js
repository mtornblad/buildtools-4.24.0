/**
 * Return all the virtual machine which have Windows as operating system
 * @return {Array/VC:VirtualMachine}
 */
(function () {
	// Get all Virtual Machines for all vCenter connections defined for this plugin
	var allVms = VcPlugin.getAllVirtualMachines();
	var vmsForOs = new Array();
	// Check if the VM has required os
	for each(var vm in allVms) {
		if(vm.config){
			var guestId = vm.config.guestId;
			if(guestId.substring(0,3) == "win"){
				vmsForOs.push(vm);
			}
		}
	}	
	return vmsForOs;
});
