/**
 * Reverts the virtual machine to the current snapshot. This is equivalent to doing snapshot.currentSnapshot.revert.
 * If no snapshot exists, then the operation does nothing, and the virtual machine state remains unchanged.
 * @param {VC:VirtualMachine} vm - The VM to revert to the current snapshot
 * @param {VC:HostSystem} host - Choice of host for the virtual machine, in case this operation causes the virtual machine to power on.
 *
 * @return {VC:Task}
 */
(function (vm, host) {
	if (vm == null) {
		throw "ReferenceError: VM cannot be null";
	}
	return vm.revertToCurrentSnapshot_Task(host);
});
