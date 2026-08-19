/**
 * The VirtualDisk.FlatVer2BackingInfo data object type contains information about backing a virtual disk using a virtual disk file on the host, in the flat file format used by GSX Server 3.x, ESX Server 2.x, and ESX Server 3.x. Flat disks are allocated when created, unlike sparse disks, which grow as needed. 
 * @param {string} fileName - Filename for the host file used in this backing.
 * @param {string} diskMode - The disk persistence mode. Valid modes are:  persistent  independent_persistent  independent_nonpersistent  nonpersistent  undoable  append
 * @param {boolean} split - [Optional] Flag to indicate the type of virtual disk file: split or monolithic. If true, the virtual disk is stored in multiple files, each 2GB.
 * @param {boolean} thinProvisioned - [Optional] Flag to indicate to the underlying filesystem, whether the virtual disk backing file should be allocated lazily (using thin provisioning). This flag is only used for file systems that support configuring the provisioning policy on a per file basis, such as VMFS3.
 * @param {boolean} writeThrough - [Optional] Flag to indicate whether writes should go directly to the file system or should be buffered.
 *
 * @return {Any}
 */
(function (fileName, diskMode, split, thinProvisioned, writeThrough) {
	if (fileName == null) throw "ReferenceError: fileName cannot be null";
	checkDiskMode(diskMode);
	var backing = new VcVirtualDiskFlatVer2BackingInfo();
	backing.fileName = fileName;
	// backing.datastore is not used for configuration. 
	backing.diskMode = diskMode;
	if (split != null) {
		backing.split = split;
	}
	if (thinProvisioned != null) {
		backing.thinProvisioned = thinProvisioned;
	}
	if (writeThrough != null) {
		backing.writeThrough = writeThrough;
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
});
