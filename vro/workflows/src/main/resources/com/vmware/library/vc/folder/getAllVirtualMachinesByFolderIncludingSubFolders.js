/**
 * Get all VMs for the specified folder and all subfolders. No authorization checking.
 * @param {VC:VmFolder} vmFolder
 *
 * @return {Array/VC:VirtualMachine}
 */
(function (vmFolder) {
	if(!vmFolder){
		throw "UndefinedParameter: vmFolder mandatory input is not defined.";
	}
	var allVms = new Array();

	getAllVmsInFolder(vmFolder);
	return allVms;

	function getAllVmsInFolder(folder) {
		var children = folder.childEntity;
		for (var i in children) {
			if (children[i] instanceof VcFolder) {
				getAllVmsInFolder(children[i]);
			}
			if (children[i] instanceof VcVirtualMachine) {
				allVms.push(children[i]);
			}
		}
	}

});
