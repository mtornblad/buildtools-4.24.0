/**
 * Force the power off of a VM
 * @param {VC:VirtualMachine} vm - VM to power off
 *
 * @return {VC:Task}
 */
(function (vm) {
	System.log("Force stop of '"+vm.name+"'");
	return vm.powerOffVM_Task();
});
