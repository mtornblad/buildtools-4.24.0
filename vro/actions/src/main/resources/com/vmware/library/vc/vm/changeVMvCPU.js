/**
 * Change the number of vCPUs in the VM.
 * @param {VC:VirtualMachine} vm - The VM to change
 * @param {number} vcpu - New vCPU number
 *
 * @return {VC:Task}
 */
(function (vm, vcpu) {
	var configSpec = new VcVirtualMachineConfigSpec();
	configSpec.numCPUs = vcpu;
	var task = vm.reconfigVM_Task( configSpec );
	return task;
});
