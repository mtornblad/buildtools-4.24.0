/**
 * [DEPRECATED] Return all hosts "viewing" the VM.
 * 
 * @param {VC:VirtualMachine} vm
 *
 * @return {Array/VC:HostSystem}
 */
(function (vm) {
	return vm.vimHost.getAllHostSystems();
});
