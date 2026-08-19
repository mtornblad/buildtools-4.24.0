/**
 * The VirtualDisk.RawDiskVer2BackingInfo data object type contains information about backing a virtual disk by using a host device, as used by GSX Server 3.x. 
 * @param {string} deviceName - The name of the device on the host system.
 * @param {string} descriptorFileName - The name of the raw disk descriptor file.
 *
 * @return {Any}
 */
(function (deviceName, descriptorFileName) {
	if (deviceName == null) throw "ReferenceError: deviceName cannot be null";
	if (descriptorFileName == null) throw "ReferenceError: descriptorFileName cannot be null";
	var backing = new VcVirtualDiskRawDiskVer2BackingInfo();
	backing.deviceName = deviceName;
	backing.descriptorFileName = descriptorFileName;
	return backing;
});
