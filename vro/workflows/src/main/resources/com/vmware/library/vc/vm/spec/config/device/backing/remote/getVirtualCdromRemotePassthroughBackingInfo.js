/**
 * The VirtualCdrom.RemotePassthroughBackingInfo data object type contains the information to specify a remote pass-through device backing of a virtual CD-ROM. 
 * @param {string} deviceName - The name of the device on the remote system.
 * @param {boolean} exclusive - Flag to indicate whether or not the virtual machine has exclusive access to the CD-ROM device.
 *
 * @return {Any}
 */
(function (deviceName, exclusive) {
	if (deviceName == null) throw "ReferenceError: deviceName cannot be null";
	if (exclusive == null) throw "ReferenceError: exclusive cannot be null";
	var backing = new VcVirtualCdromRemotePassthroughBackingInfo();
	backing.deviceName = deviceName;
	backing.exclusive = exclusive;
	return backing;
});
