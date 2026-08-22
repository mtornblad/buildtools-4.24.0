/**
 * Returns a virtual machine description string for a VC2 VM.
 * The string contains the virtual machine display name and it's power status.
 * @param {VC:VirtualMachine} vm
 *
 * @return {string}
 */
(function (vm) {
	var text = "VM '" + vm.name + " is '" + vm.runtime.powerState.value + "'" ;
	return text;
});
