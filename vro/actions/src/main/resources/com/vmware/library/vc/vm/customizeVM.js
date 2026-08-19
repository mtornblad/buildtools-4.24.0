/**
 * Try to customize a VM. (no clone operation done)
 * 
 * If any Exception appens, raise a "VMware3:CloneException" with no object attached.
 * @param {VC:VirtualMachine} vm - VM to clone
 * @param {Any} customizationSpec - VimCustomizationSpec: Specifies the ustomization for the virtual machine.
 *
 * @return {VC:Task}
 */
(function (vm, customizationSpec) {
	try {
		return vm.customizeVM_Task(customizationSpec)
	}
	catch (ex) {
		throw "Unable to start clone operation: " + ex;
	}
});
