/**
 * Start / Resume a VM. Return the start task
 * @param {VC:VirtualMachine} vm - VM to start or resume
 * @param {VC:HostSystem} host - [Optional] The host where the virtual machine is to be powered on. If no host is specified, the current associated host is used. This field must specify a host that is part of the same compute resource that the virtual machine is currently associated with. If this host is not compatible, the current host association is used.
 *
 * @return {VC:Task}
 */
(function (vm, host) {
	return vm.powerOnVM_Task(host);
});
