/**
 * Set all disks of the VM to the mode: independent non-persistent
 * Return the task for reconfiguring the VM devices
 * Deprecated in favor of setDisksToNonPersistent
 * 
 * @param {VC:VirtualMachine} vm
 *
 * @return {VC:Task}
 */
(function (vm) {
	return System.getModule("com.vmware.library.vc.vm").setDisksToNonPersistent(vm);
});
