/**
 * The data object type for a device backing of a virtual parallel port. 
 * @param {string} deviceName - The name of the device on the host system.
 *
 * @return {Any}
 */
(function (deviceName) {
	if (deviceName == null) throw "ReferenceError: deviceName cannot be null";
	var backing = new VcVirtualParallelPortDeviceBackingInfo();
	backing.deviceName = deviceName;
	return backing;
});
