/**
 * Remove all the snapshots associated with this virtual machine. If the virtual machine does not have any snapshots, then this operation simply returns successfully. 
 * @param {VC:VirtualMachine} vm - VM from which to remove the snapshot
 *
 * @return {VC:Task}
 */
(function (vm) {
	if (vm == null) {
		throw "ReferenceError: VM cannot be null";
	}
	return vm.removeAllSnapshots_Task();
});
