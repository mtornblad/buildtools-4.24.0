/**
 * Deprecated: use updateToolsOnWindowsVirtualMachineWithoutRebooting
 * 
 * Upgrade vm tools at next reboot
 * @param {VC:VirtualMachine} vm
 *
 * @return {VC:Task}
 */
(function (vm) {
	task = vm.upgradeTools_Task('/s /v"/qn REBOOT=ReallySuppress"');
	return task;
});
