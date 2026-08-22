/**
 * Destroy the Virtual Machine, removing it from the Inventory AND from the Datastore!
 * @param {VC:VirtualMachine} vm - VM to destroy
 *
 * @return {VC:Task}
 */
(function (vm) {
	if (vm.summary.runtime.powerState.value != "poweredOff") {
		throw "VmStateError: The VM must be powered off before deletion";
	}
	return vm.destroy_Task();
});
