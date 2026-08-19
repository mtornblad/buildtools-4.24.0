/**
 * Get total number of NIC (network interface card) of a VM
 * @param {VC:VirtualMachine} vm - VM to count nic number
 *
 * @return {number}
 */
(function (vm) {
	var devices = vm.config.hardware.device;
	var result = 0;
	for (var i in devices) {
	    if (System.getModule("com.vmware.library.vc.vm.network").isSupportedNic(devices[i])) {
			result++;
		}

	}
	return result;
});
