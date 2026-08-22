/**
 * VirtualDevice.FileBackingInfo is a data object type for information about a file backing for a device in a virtual machine. 
 * @param {string} fileName - Filename for the host file used in this backing.
 *
 * @return {Any}
 */
(function (fileName) {
	if (fileName == null) throw "ReferenceError: fileName cannot be null";
	var backing = new VcVirtualCdromIsoBackingInfo();
	backing.fileName = fileName;
	// backing.datastore is not used for configuration. 
	return backing;
});
