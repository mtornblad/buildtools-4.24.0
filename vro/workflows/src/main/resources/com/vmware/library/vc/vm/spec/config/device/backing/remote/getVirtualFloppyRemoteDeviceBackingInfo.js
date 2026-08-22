/**
 * The data object type for remote device backing of a virtual floppy drive. 
 * @param {string} deviceName - The name of the device on the remote system.
 *
 * @return {Any}
 */
(function (deviceName) {
	if (deviceName == null) throw "ReferenceError: deviceName cannot be null";
	var backing = new VcVirtualFloppyRemoteDeviceBackingInfo();
	backing.deviceName = deviceName;

	return backing;
});
