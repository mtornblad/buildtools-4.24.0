/**
 * Computes a SCSI disk capacity in GBytes.
 * @param {VC:HostSystem} host - The vCenter host system
 * @param {string} diskName - The disk name
 *
 * @return {number}
 */
(function (host, diskName) {
	if (host != null && diskName != null) {
		var hostDatastoreSystem = VcPlugin.toManagedObject( host, host.configManager.datastoreSystem );
		var hostScsiDisks = hostDatastoreSystem.queryAvailableDisksForVmfs(null);

		for each (var disk in hostScsiDisks){
			if (diskName == disk.displayName){
				var capacity = disk.capacity;
				return capacity.block * capacity.blockSize / 1073741824;
				break;
			}
		}
	}
	return 0;
});
