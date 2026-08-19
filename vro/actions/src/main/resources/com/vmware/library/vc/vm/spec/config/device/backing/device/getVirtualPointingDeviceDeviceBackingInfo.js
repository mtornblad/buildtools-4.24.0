/**
 * The VirtualPointingDevice.DeviceBackingInfo provides information about the physical mouse backing the VirtualPointingDevice data object type. 
 * @param {string} deviceName - The name of the device on the host system.
 * @param {VC:VirtualPointingDeviceHostChoice} hostPointingDevice - This optional property defines the mouse type (two-button, three-button, and so on). The mouse type determines how the user interacts with the host mouse. The valid values are specified in the VirtualPointingDeviceHostChoice list.
 *
 * @return {Any}
 */
(function (deviceName, hostPointingDevice) {
	if (deviceName == null) throw "ReferenceError: deviceName cannot be null";
	var backing = new VcVirtualPointingDeviceDeviceBackingInfo();
	backing.deviceName = deviceName;
	if (hostPointingDevice != null) {
		backing.hostPointingDevice = hostPointingDevice.name;
	}
	return backing;

});
