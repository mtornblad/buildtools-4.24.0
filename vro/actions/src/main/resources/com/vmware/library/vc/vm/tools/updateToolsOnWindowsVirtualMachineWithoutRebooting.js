/**
 * Upgrade Vmware tools on Windows machine without performing an automatic rebooting
 * @param {VC:VirtualMachine} vm
 *
 * @return {VC:Task}
 */
(function (vm) {
	task = vm.upgradeTools_Task('/s /v"/qn REBOOT=ReallySuppress"');
	return task;
});
