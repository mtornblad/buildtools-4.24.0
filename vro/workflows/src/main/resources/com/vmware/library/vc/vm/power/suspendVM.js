/**
 * Suspend a VM. Return the suspend Task
 * @param {VC:VirtualMachine} vm - VM to suspend
 *
 * @return {VC:Task}
 */
(function (vm) {
	return vm.suspendVM_Task();
});
