/**
 * Set values common to all Virtual Device. Should not be called directly to create a VirtualDevice!!!
 * 
 * VirtualDevice is the base data object type for devices in a virtual machine. This type contains enough information about a virtual device to allow clients to display devices they do not recognize. For example, a client with an older version than the server to which it connects may see a device without knowing what it is. 
 * @param {Any} device - Virtual Device to set values.
 * @param {Any} backing - [Optional] Any valid VirtualDeviceBackingInfo, depend on the device itself.
 * @param {Any} connectable - [Optional] VimVirtualDeviceConnectInfo: Information about restrictions on removing this device while a virtual machine is running. If the device is not removable, then this property is null.
 * @param {number} controllerKey - [Optional] Object key that denotes the controller object for this device. This property contains the key property value of the controller device object.
 * @param {Any} deviceInfo - [Optional] VimDescription: This property provides a label and summary information for the device.
 * @param {number} key - [Optional] This property is a unique key that distinguishes this device from other devices in the same virtual machine. This must be unique. Can only be setted by users at create time
 * @param {number} unitNumber - [Optioanl] Unit number of this device on its controller. This property is null if the controller property is null (for example, when the device is not attached to a specific controller object).  Normally, two devices on the same controller may not be assigned the same unit number.
 *
 * @return {Any}
 */
(function (device, backing, connectable, controllerKey, deviceInfo, key, unitNumber) {
	if (device == null) throw "ReferenceError: device cannot be null. getVirtualDevice must be called from another getVirtual[device] action";
	if (backing != null) {
		if (checkBackingType(backing) == true) {
			device.backing = backing;
		}
	}
	if (connectable != null) {
		if (connectable instanceof VcVirtualDeviceConnectInfo) {
			device.connectable = connectable;
		}
		else {
			throw "ReferenceError: connectable must be of type 'VcVirtualDeviceConnectInfo'";
		}
	}
	if (deviceInfo != null) {
		if (deviceInfo instanceof VcDescription) {
			device.deviceInfo = deviceInfo;
		}
		else {
			throw "ReferenceError: deviceInfo must be of type 'VcDescription'";
		}
	}
	if (key != null) {
		device.key = key;
	}
	else {
		device.key = 0;
		System.log("Device key not set. Force to 0");
	}
	if (unitNumber != null) {
		device.unitNumber = unitNumber;
	}

	return device;


	function checkBackingType(backing) {
		if (backing instanceof VcVirtualCdromAtapiBackingInfo) return true;
		if (backing instanceof VcVirtualCdromPassthroughBackingInfo) return true;
		if (backing instanceof VcVirtualDiskRawDiskVer2BackingInfo) return true;
		if (backing instanceof VcVirtualDiskPartitionedRawDiskVer2BackingInfo) return true;
		if (backing instanceof VcVirtualEthernetCardLegacyNetworkBackingInfo) return true;
		if (backing instanceof VcVirtualEthernetCardNetworkBackingInfo) return true;
		if (backing instanceof VcVirtualEthernetCardDistributedVirtualPortBackingInfo) return true;
		if (backing instanceof VcVirtualFloppyDeviceBackingInfo) return true;
		if (backing instanceof VcVirtualParallelPortDeviceBackingInfo) return true;
		if (backing instanceof VcVirtualPointingDeviceDeviceBackingInfo) return true;
		if (backing instanceof VcVirtualSCSIPassthroughDeviceBackingInfo) return true;
		if (backing instanceof VcVirtualSerialPortDeviceBackingInfo) return true;
		if (backing instanceof VcVirtualSoundCardDeviceBackingInfo) return true;
		if (backing instanceof VcVirtualDeviceFileBackingInfo) return true;
		if (backing instanceof VcVirtualDevicePipeBackingInfo) return true;
		if (backing instanceof VcVirtualDeviceRemoteDeviceBackingInfo) return true;
		
		if (backing instanceof VcVirtualCdromIsoBackingInfo) return true;
		if (backing instanceof VcVirtualDiskFlatVer1BackingInfo) return true;
		if (backing instanceof VcVirtualDiskFlatVer2BackingInfo) return true;
		if (backing instanceof VcVirtualDiskRawDiskMappingVer1BackingInfo) return true;
		if (backing instanceof VcVirtualDiskSparseVer1BackingInfo) return true;
		if (backing instanceof VcVirtualDiskSparseVer2BackingInfo) return true;
		if (backing instanceof VcVirtualFloppyImageBackingInfo) return true;
		if (backing instanceof VcVirtualParallelPortFileBackingInfo) return true;
		if (backing instanceof VcVirtualSerialPortFileBackingInfo) return true;

		if (backing instanceof VcVirtualSerialPortPipeBackingInfo) return true;
		
		if (backing instanceof VcVirtualCdromRemoteAtapiBackingInfo) return true;
		if (backing instanceof VcVirtualCdromRemotePassthroughBackingInfo) return true;
		if (backing instanceof VcVirtualFloppyRemoteDeviceBackingInfo) return true;
		throw ("TypeError: backing is not of a valide type. type is: " + System.getObjectClassName(backing));
	}
});
