/**
 * Set all disks of the VM to the mode: independent non-persistent
 * Return the task for reconfiguring the VM devices
 * @param {VC:VirtualMachine} vm
 *
 * @return {VC:Task}
 */
(function (vm) {
	var devices = vm.config.hardware.device;

	var virtualMachineConfigSpec = new VcVirtualMachineConfigSpec();

	var deviceChange = new Array();
	for (var i in devices) {
		if (devices[i] instanceof VcVirtualDisk) {
			virtualDisk = devices[i];

			virtualDeviceConfigSpec = new VcVirtualDeviceConfigSpec();

			virtualDisk.backing.diskMode = VcVirtualDiskMode.independent_nonpersistent;

			virtualDeviceConfigSpec.device = virtualDisk;
			virtualDeviceConfigSpec.operation = VcVirtualDeviceConfigSpecOperation.edit;

			deviceChange.push(virtualDeviceConfigSpec);
		}
	}
	virtualMachineConfigSpec.deviceChange = deviceChange;


	return vm.reconfigVM_Task(virtualMachineConfigSpec);
});
