/**
 * VirtualDevice is the base data object type for devices in a virtual machine. This type contains enough information about a virtual device to allow clients to display devices they do not recognize. For example, a client with an older version than the server to which it connects may see a device without knowing what it is. 
 * @param {boolean} allowGuestControl - Flag to allow the guest to control whether the connectable device is connected.
 * @param {boolean} connected - Flag indicating the device is currently connected. Valid only while the virtual machine is running.
 * @param {boolean} startConnected - Flag to specify whether or not to connect the device when the virtual machine starts.
 *
 * @return {Any}
 */
(function (allowGuestControl, connected, startConnected) {
	if (allowGuestControl == null) throw "ReferenceError: Creating VirtualDeviceConnectInfo, [allowGuestControl cannot be null]";
	if (connected == null) throw "ReferenceError: Creating VirtualDeviceConnectInfo, [connected cannot be null]";
	if (startConnected == null) throw "ReferenceError: Creating VirtualDeviceConnectInfo, [startConnected cannot be null]";
	var info = new VcVirtualDeviceConnectInfo();
	info.allowGuestControl = allowGuestControl;
	info.connected = connected;
	info.startConnected = startConnected;
	return info;
});
