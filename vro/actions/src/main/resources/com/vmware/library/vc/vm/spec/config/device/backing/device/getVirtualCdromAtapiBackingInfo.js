/**
 * The VirtualCdrom.AtapiBackingInfo data object type represents an ATAPI device backing for a virtual CD-ROM. 
 * @param {string} deviceName - The name of the device on the host system.
 *
 * @return {Any}
 */
(function (deviceName) {
	if (deviceName == null) throw "ReferenceError: deviceName cannot be null";
	var backing = new VcVirtualCdromAtapiBackingInfo();
	backing.deviceName = deviceName;
	return backing;
});
