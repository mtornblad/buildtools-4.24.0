/**
 * This data object type provides information for backing a virtual serial port with a host serial port device. 
 * @param {string} deviceName - The name of the device on the host system.
 *
 * @return {Any}
 */
(function (deviceName) {
	if (deviceName == null) throw "ReferenceError: deviceName cannot be null";
	var backing = new VcVirtualSerialPortDeviceBackingInfo();
	backing.deviceName = deviceName;
	return backing;
});
