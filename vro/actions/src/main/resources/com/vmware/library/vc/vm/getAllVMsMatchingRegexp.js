/**
 * @param {string} regexp
 *
 * @return {Array/VC:VirtualMachine}
 */
(function (regexp) {
	// Get all Virtual Machines for all vCenter connections defined for this plugin
	var allVms = VcPlugin.getAllVirtualMachines();
	var vms = new Array();
	// Check if the VM match the regexp
	for (var i in allVms) {
		if (allVms[i].name.match(regexp)) {
			vms.push(allVms[i]);
		}
	}	
	return vms;
});
