/**
 * The data object type for file image backing of a virtual floppy drive. 
 * @param {string} fileName - Filename for the host file used in this backing.
 *
 * @return {Any}
 */
(function (fileName) {
	if (fileName == null) throw "ReferenceError: fileName cannot be null";
	var backing = new VcVirtualFloppyImageBackingInfo();
	backing.fileName = fileName;
	// backing.datastore is not used for configuration. 
	return backing;
});
