/**
 * Find and return VSAN disk objects by their names
 * 
 * @param {VC:HostSystem} host - Host whose VSAN disks to search
 * @param {Array/string} diskNames - Names of VSAN disks to find
 *
 * @return {Array/Any}
 */
(function (host, diskNames) {
	var disks = [];

	var vsanDisks = host.configManager.vsanSystem.queryDisksForVsan();
	for (var i in diskNames) {
		var diskName = diskNames[i];
		for (var j in vsanDisks) {
			var disk = vsanDisks[j].disk;
			if (diskName == disk.displayName) {
				disks.push(disk);
			}
		}
	}

	return disks;
});
