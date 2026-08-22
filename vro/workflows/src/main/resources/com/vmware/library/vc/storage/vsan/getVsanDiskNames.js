/**
 * Get the names of VSAN disks of the given type and state
 * 
 * @param {VC:HostSystem} host - Host whose VSAN disks to search
 * @param {string} state - State of the disks
 * @param {boolean} ssd - Type of the disks
 *
 * @return {Array/string}
 */
(function (host, state, ssd) {
	var diskNames = [];

	var vsanDisks = host.configManager.vsanSystem.queryDisksForVsan();
	for (var i in vsanDisks) {
		var vsanDisk = vsanDisks[i];
		if (state == undefined || state == null || vsanDisk.state == state) {
			var disk = vsanDisk.disk;
			if (ssd == undefined || ssd == null || disk.ssd == ssd) {
				diskNames.push(disk.displayName);
			}
		}
	}

	return diskNames;
});
