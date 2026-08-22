/**
 * Try to clone a VM.
 * 
 * @param {VC:VirtualMachine} vm - VM to clone
 * @param {VC:VmFolder} folder - The location of the new virtual machine.
 * @param {string} name - The name of the new virtual machine.
 * @param {Any} spec - VimVirtualMachineCloneSpec: Specifies how to clone the virtual machine.
 *
 * @return {VC:Task}
 */
(function (vm, folder, name, spec) {
	try {
		return vm.cloneVM_Task(folder, name, spec);
	}
	catch (ex) {
		throw "Unable to start clone operation: " + ex;
	}
});
