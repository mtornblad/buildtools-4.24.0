/**
 * Create a new VimVirtualDeviceConfigSpec for a VimVirtualDiskFlatVer2BackingInfo.
 * The VirtualDisk.FlatVer2BackingInfo data object type contains information about backing a virtual disk using a virtual disk file on the host, in the flat file format used by GSX Server 3.x, ESX Server 2.x, and ESX Server 3.x. Flat disks are allocated when created, unlike sparse disks, which grow as needed. 
 * @param {Any} sizeInGB
 * @param {VC:Datastore} datastore
 * @param {number} controllerKey
 * @param {number} diskIndex
 * @param {VC:VirtualDiskMode} diskMode
 * @param {boolean} thinProvisioned
 *
 * @return {Any}
 */
(function (sizeInGB, datastore, controllerKey, diskIndex, diskMode, thinProvisioned) {
	// Create Disk BackingInfo
	var diskBackingInfo = new VcVirtualDiskFlatVer2BackingInfo();
	diskBackingInfo.diskMode = diskMode.value;
	var datastorePath = "[" + datastore.info.name + "]";
	diskBackingInfo.fileName = datastorePath;
	diskBackingInfo.thinProvisioned = thinProvisioned;
	// Create VirtualDisk
	var disk = new VcVirtualDisk();
	disk.backing = diskBackingInfo;
	disk.controllerKey = controllerKey;
	disk.key = -2;
	// Index 0 is not valid since Vi 4.0 (probably a bug)
	disk.unitNumber = diskIndex;
	disk.capacityInKB = parseInt( "" + (sizeInGB*1024*1024) );
	// Create Disk ConfigSpec
	deviceConfigSpec = new VcVirtualDeviceConfigSpec();
	deviceConfigSpec.device = disk;
	deviceConfigSpec.fileOperation = VcVirtualDeviceConfigSpecFileOperation.create;
	deviceConfigSpec.operation = VcVirtualDeviceConfigSpecOperation.add;

	return deviceConfigSpec;
});
