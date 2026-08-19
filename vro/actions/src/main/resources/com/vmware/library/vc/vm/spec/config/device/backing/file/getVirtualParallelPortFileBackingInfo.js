/**
 * The data object type for a file backing of a virtual parallel port. 
 * @param {string} fileName - Filename for the host file used in this backing.
 *
 * @return {Any}
 */
(function (fileName) {
	if (fileName == null) throw "ReferenceError: fileName cannot be null";
	var backing = new VcVirtualParallelPortFileBackingInfo();
	backing.fileName = fileName;
	// backing.datastore is not used for configuration. 
	return backing;
});
