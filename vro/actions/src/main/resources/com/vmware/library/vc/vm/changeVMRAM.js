/**
 * Change the VM memory size.
 * @param {VC:VirtualMachine} vm - The VM to change
 * @param {number} memory - New memory value
 *
 * @return {VC:Task}
 */
(function (vm, memory) {
	var configSpec = new VcVirtualMachineConfigSpec();
	configSpec.memoryMB = memory;
	var task = vm.reconfigVM_Task( configSpec );
	return task;
});
