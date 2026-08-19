/**
 * The VirtualDisk data object type contains information about a disk in a virtual machine. 
 * The virtual disk backing object types in the VirtualDisk data object type describe the different virtual disk backings available. The disk format version in each case describes the version of the format that is used. 
 * 
 * Supported virtual disk backings: Sparse disk format, version 1 and 2 
 * The virtual disk backing grows when needed. Supported only for GSX Server. 
 * Flat disk format, version 1 and 2 
 * The virtual disk backing is preallocated. Version 1 is supported only for GSX Server. 
 * Raw disk format, version 2 
 * The virtual disk backing uses a full physical disk drive to back the virtual disk. Supported only for GSX Server. 
 * Partitioned raw disk format, version 2 
 * The virtual disk backing uses one or more partitions on a physical disk drive to back a virtual disk. Supported only for GSX Server. 
 * Raw disk mapping, version 1 
 * The virtual disk backing uses a raw device mapping to back the virtual disk. Supported for ESX Server
 * @param {Any} backing - [Optional] Any valid VirtualDeviceBackingInfo, depend on the device itself.
 * @param {Any} connectable - [Optional] VimVirtualDeviceConnectInfo: Information about restrictions on removing this device while a virtual machine is running. If the device is not removable, then this property is null.
 * @param {number} controllerKey - [Optional] Object key that denotes the controller object for this device. This property contains the key property value of the controller device object.
 * @param {Any} deviceInfo - [Optional] VimDescription: This property provides a label and summary information for the device.
 * @param {number} key - [Optional] This property is a unique key that distinguishes this device from other devices in the same virtual machine. This must be unique. Can only be setted by users at create time
 * @param {number} unitNumber - [Optional] Unit number of this device on its controller. This property is null if the controller property is null (for example, when the device is not attached to a specific controller object).  Normally, two devices on the same controller may not be assigned the same unit number.
 * @param {number} capacityInKB - Capacity of this virtual disk.
 * @param {Any} shares - [Optional] VimSharesInfo: Disk shares, used for resource scheduling.
 *
 * @return {Any}
 */
(function (backing, connectable, controllerKey, deviceInfo, key, unitNumber, capacityInKB, shares) {
	var device = new VcVirtualDisk();
	device = System.getModule("com.vmware.library.vc.vm.spec.config.device").getVirtualDevice(device,backing,connectable,controllerKey,deviceInfo,key,unitNumber);
	if (capacityInKB == null) throw "ReferenceError: capacityInKB cannot be null";
	device.capacityInKB = capacityInKB;
	if (shares != null){
		if (shares instanceof VcSharesInfo) {
			device.shares = shares;
		}
		else {
			throw "TypeError: shares must be of type 'VcSharesInfo'";
		}
	}
	return device;
});
