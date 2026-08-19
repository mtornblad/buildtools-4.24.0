/**
 * Try to linked clone a VM.
 * 
 * @param {VC:VirtualMachine} vm - VM to clone
 * @param {VC:VmFolder} folder - The location of the new virtual machine.
 * @param {string} name - The name of the new virtual machine.
 * @param {Any} spec - VcVirtualMachineCloneSpec: Specifies how to clone the virtual machine.
 * @param {VC:VirtualMachineSnapshot} snapshot - VcVirtualMachineSnapshot to base the clone of
 *
 * @return {VC:Task}
 */
(function (vm, folder, name, spec, snapshot) {
	try {
		spec.location.diskMoveType = "createNewChildDiskBacking";
		spec.snapshot = snapshot.reference; 
		
		return vm.cloneVM_Task(folder, name, spec);
	} catch (ex) {
		throw "Unable to start clone operation: " + ex;
	}
});
