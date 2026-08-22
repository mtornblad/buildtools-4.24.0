/**
 * Resets power on this virtual machine. If the current state is poweredOn, then this method first performs powerOff(hard). Once the power state is poweredOff, then this method performs powerOn(option).
 * Although this method functions as a powerOff followed by a powerOn, the two operations are atomic with respect to other clients, meaning that other power operations cannot be performed until the reset method completes.
 * @param {VC:VirtualMachine} vm - VM to reset
 *
 * @return {VC:Task}
 */
(function (vm) {
	return vm.resetVM_Task();
});
