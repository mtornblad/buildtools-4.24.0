/**
 * This data object type provides information for backing a virtual serial port with a host file. 
 * @param {string} fileName - Filename for the host file used in this backing.
 *
 * @return {Any}
 */
(function (fileName) {
	if (fileName == null) throw "ReferenceError: fileName cannot be null";
	var backing = new VcVirtualSerialPortFileBackingInfo();
	backing.fileName = fileName;
	// backing.datastore is not used for configuration. 
	return backing;
});
