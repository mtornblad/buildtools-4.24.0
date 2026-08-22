/**
 * The data object type for device backing of a virtual floppy drive. 
 * @param {string} deviceName - The name of the device on the host system.
 *
 * @return {Any}
 */
(function (deviceName) {
	if (deviceName == null) throw "ReferenceError: deviceName cannot be null";
	var backing = new VcVirtualFloppyDeviceBackingInfo();
	backing.deviceName = deviceName;
	return backing;
});
