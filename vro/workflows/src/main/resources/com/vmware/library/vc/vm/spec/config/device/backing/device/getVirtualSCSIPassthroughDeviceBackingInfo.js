/**
 * The VirtualSCSIPassthrough.DeviceBackingInfo data object type contains information about the backing that maps the virtual device onto a physical device. 
 * @param {string} deviceName - The name of the device on the host system.
 *
 * @return {Any}
 */
(function (deviceName) {
	if (deviceName == null) throw "ReferenceError: deviceName cannot be null";
	var backing = new VcVirtualSCSIPassthroughDeviceBackingInfo();
	backing.deviceName = deviceName;
	return backing;
});
