/**
 * 
 * 		The VirtualDisk.FlatVer2BackingInfo data object type contains information about backing a virtual disk using a virtual disk file on the host, in the flat file format used by GSX Server 3.x, ESX Server 2.x, and ESX Server 3.x. Flat disks are allocated when created, unlike sparse disks, which grow as needed. 
 * @param {string} fileName - Filename for the host file used in this backing.
 * @param {string} compatibilityMode - [Optional] Raw device mappings support a compatibility mode of "virtual" or "physical". In "virtual" compatibility mode, the disk can use the disk modes described in the diskMode field. In "physical" compatibility mode, the disk modes are ignored; commands are passed directly to the backing LUN.
 * @param {string} deviceName - [Optional] The host-specific device the LUN is being accessed through. If the target LUN is not available on the host then it is empty. For example, this could happen if it has accidentally been masked out.
 * @param {string} diskMode - [Optional] The disk persistence mode. Valid modes are:  persistent  independent_persistent  independent_nonpersistent  nonpersistent  undoable  append
 * @param {string} lunUuid - [Optional] Unique identifier of the LUN this RDM is hooked up to.
 *
 * @return {Any}
 */
(function (fileName, compatibilityMode, deviceName, diskMode, lunUuid) {
	if (fileName == null) throw "ReferenceError: fileName cannot be null";
	var backing = new VcVirtualDiskRawDiskMappingVer1BackingInfo();
	backing.fileName = fileName;
	// backing.datastore is not used for configuration. 
	if (compatibilityMode != null) {
		compatibilityMode = compatibilityMode.toLowerCase();
		checkCompatibilityMode(compatibilityMode);
		backing.compatibilityMode = compatibilityMode;
	}
	if (deviceName != null) {
		backing.deviceName = deviceName;
	}
	if (diskMode != null) {
		diskMode = diskMode.toLowerCase();
		checkDiskMode(diskMode);
		backing.diskMode = diskMode;
	}
	if (lunUuid != null) {
		backing.lunUuid = lunUuid;
	}
	return backing;


	function checkDiskMode(diskMode) {
		if (diskMode == "persistent") return true;
		if (diskMode == "independent_persistent") return true;
		if (diskMode == "independent_nonpersistent") return true;
		if (diskMode == "nonpersistent") return true;
		if (diskMode == "undoable") return true;
		if (diskMode == "append") return true;
		throw "EvalError: diskMode can only be set to persistent, independent_persistent, independent_nonpersistent, nonpersistent, undoable or append";
	}

	function checkCompatibilityMode(compatibilityMode) {
		if (compatibilityMode == "virtual") return true;
		if (compatibilityMode == "physical") return true;
		throw "EvalError: compatibilityMode can only be set to virtual or physical";	
	}
});
