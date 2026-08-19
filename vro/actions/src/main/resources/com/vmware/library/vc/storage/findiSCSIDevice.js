/**
 * Finds the iSCSI device for particular host
 * @param {VC:HostSystem} host - The Virtual Center Host
 *
 * @return {string}
 */
(function (host) {
	var hostStorageSystem = VcPlugin.toManagedObject( host, host.configManager.storageSystem );

	// Display available storage adapters
	var hostBusAdapters = hostStorageSystem.storageDeviceInfo.hostBusAdapter;

	for each (var busAdapter in hostBusAdapters){
		if(busAdapter.driver == 'iscsi_vmk'){
			return busAdapter.device;
		}
	}

	throw "The iSCSI adapter is not enabled.";
});
