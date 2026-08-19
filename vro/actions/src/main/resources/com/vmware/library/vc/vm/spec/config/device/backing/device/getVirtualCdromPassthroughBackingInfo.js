/**
 * The VirtualCdrom.PassthroughBackingInfo data class represents a device pass-through backing for a virtual CD-ROM. 
 * @param {string} deviceName - The name of the device on the host system.
 * @param {boolean} exclusive - Flag to indicate whether or not the virtual machine has exclusive CD-ROM device access.
 *
 * @return {Any}
 */
(function (deviceName, exclusive) {
	if (deviceName == null) throw "ReferenceError: deviceName cannot be null";
	if (exclusive == null) throw "ReferenceError: exclusive cannot be null";
	var backing = new VcVirtualCdromPassthroughBackingInfo();
	backing.deviceName = deviceName;
	backing.exclusive = exclusive;
	return backing;
});
