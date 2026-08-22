/**
 * Returns a list of configured send or static iSCSI targets in the following format: 'IPAddress Port iSCSIName'
 * @param {VC:HostSystem} host - The Virtual Center Host
 * @param {string} type - The type of the iSCSI target. Possible values 'Send' and 'Static'
 *
 * @return {Array/string}
 */
(function (host, type) {
	if (host == null || type == null || type == ""){
		return [];
	}

	var hostStorageSystem = VcPlugin.toManagedObject( host, host.configManager.storageSystem );

	// Display available storage adapters
	var hostBusAdapters = hostStorageSystem.storageDeviceInfo.hostBusAdapter;

	for each (var busAdapter in hostBusAdapters){
		if(busAdapter.driver == 'iscsi_vmk'){
			var targetList = [];
			var delimiter = " ";
			if(type == 'Send'){
				for each(var target in busAdapter.configuredSendTarget){
					targetList.push(target.address + delimiter + target.port); 
				}
			} else if (type == 'Static'){
				for each(var target in busAdapter.configuredStaticTarget){
					targetList.push(target.address + delimiter + target.port + delimiter + target.iScsiName); 
				}
			} else {
				throw "Unknown target type '" + type + "'";
			}
			return targetList;
		}
	}

	throw "The iSCSI adapter is not enabled.";
});
