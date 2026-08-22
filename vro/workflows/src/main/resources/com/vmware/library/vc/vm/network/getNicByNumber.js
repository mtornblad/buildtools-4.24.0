/**
 * Return a Network card device (VimVirtualE1000, VimVirtualVmxnet, VimVirtualPCNet32). The network position let you choose if you want to get the 1st, 2nd... 5th network card.
 * @param {VC:VirtualMachine} vm - VM from which to get the network card
 * @param {number} nicPosition - Let you choose if you want to get the 1st, 2nd... 5th network card. If no valid value, 1st if used.
 *
 * @return {Any}
 */
(function (vm, nicPosition) {
	var devices = vm.config.hardware.device;
	if (nicPosition <= 0 || nicPosition > 5) nicPosition = 1;
	var actualPos = 1;
	for (var i in devices) {
		if (System.getModule("com.vmware.library.vc.vm.network").isSupportedNic(devices[i])) {
			if (actualPos++ == nicPosition) {
				System.log("Found a Virtual Ethernet card at " + i + ". Key: " + devices[i].key);
				return devices[i];
			}
		}

	}
	return null
});
