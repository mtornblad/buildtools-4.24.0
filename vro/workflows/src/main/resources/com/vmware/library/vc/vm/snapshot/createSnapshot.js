/**
 * Creates a new snapshot of this virtual machine. As a side effect, this updates the current snapshot. 
 * Any % (percent) character used in this name parameter must be escaped, unless it is used to start an escape sequence. Clients may also escape any other characters in this name parameter. 
 * @param {VC:VirtualMachine} vm - The VM on which to create a snapshot
 * @param {string} name - The name for this snapshot. The name need not be unique for this virtual machine.
 * @param {string} description - A description for this snapshot. If omitted, a default description may be provided.
 * @param {boolean} memory - If TRUE, a dump of the internal state of the virtual machine (basically a memory dump) is included in the snapshot.
 * @param {boolean} quiesce - If TRUE and the virtual machine is powered on when the snapshot is taken, VMware Tools is used to quiesce the file system in the virtual machine.
 *
 * @return {VC:Task}
 */
(function (vm, name, description, memory, quiesce) {
	if (vm == null) {
		throw "ReferenceError: VM cannot be null";
	}
	if (name == null || name == "") {
		throw "ReferenceError: Name cannot be null or empty string";
	}
	return vm.createSnapshot_Task(name, description, memory, quiesce);
});
