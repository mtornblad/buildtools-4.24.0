/**
 * Retrun the network for a given VM nic
 * @param {VC:VirtualMachine} vm - VM to get the first network
 * @param {number} nicNumber - 1 to 4: the nic number
 *
 * @return {VC:Network}
 */
(function (vm, nicNumber) {
	var devices = vm.config.hardware.device;

	for (var i in devices) {
		if (System.getModule("com.vmware.library.vc.vm.network").isSupportedNic(devices[i])) {
			if (--nicNumber == 0) {
				if (devices[i].backing instanceof VcVirtualEthernetCardNetworkBackingInfo) {
					return VcPlugin.convertToVimManagedObject(vm ,devices[i].backing.network);
				} else if (devices[i].backing instanceof VcVirtualEthernetCardDistributedVirtualPortBackingInfo) {
					var portgroupId = null;
					var portgroupKey = devices[i].backing.port.portgroupKey;
					var networks = vm.network;
					for (var j in networks) {
						var network = networks[j];
						if (network instanceof VcDistributedVirtualPortgroup) {
							if (network.key == portgroupKey) {
								portgroupId = network.id;
								break;
							}
						}
					}
					if (portgroupId == null) {
						return null;
					}
					var moRef = new VcManagedObjectReference();
					moRef.type = "DistributedVirtualPortgroup";
					moRef.value = portgroupId;
					return VcPlugin.convertToVimManagedObject(vm ,moRef);
				} else {
					return null;
				}
			}
		}
	}
	return null;
});
