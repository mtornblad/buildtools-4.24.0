/**
 * Tries to shut down a virtual machine's guest OS. If the virtual machine is not powered off after a specified timeout, forces power off.
 * @param {VC:VirtualMachine} vm - VM to shutdown
 * @param {number} timeout - Timeout to wait before force power off [min]
 * @param {number} polling - Polling rate [s]
 *
 * @return {void}
 */
(function (vm, timeout, polling) {
	try {
		System.getModule("com.vmware.library.vc.vm.power").shutdownVM(vm, timeout, polling);
	}
	catch (ex) {
		System.log(ex);
		var task = System.getModule("com.vmware.library.vc.vm.power").forcePowerOff(vm);
		System.getModule("com.vmware.library.vc.basic").vim3WaitTaskEnd(task, false, 1);
	}
});
