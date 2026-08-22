/**
 * The VirtualSCSIPassthrough data object type contains information about a SCSI device on the virtual machine that is being backed by a generic SCSI device on the host via passthrough. 
 * @param {Any} backing - [Optional] Any valid VirtualDeviceBackingInfo, depend on the device itself.
 * @param {Any} connectable - [Optional] VimVirtualDeviceConnectInfo: Information about restrictions on removing this device while a virtual machine is running. If the device is not removable, then this property is null.
 * @param {number} controllerKey - [Optional] Object key that denotes the controller object for this device. This property contains the key property value of the controller device object.
 * @param {Any} deviceInfo - [Optional] VimDescription: This property provides a label and summary information for the device.
 * @param {number} key - [Optional] This property is a unique key that distinguishes this device from other devices in the same virtual machine. This must be unique. Can only be setted by users at create time
 * @param {number} unitNumber - [Optioanl] Unit number of this device on its controller. This property is null if the controller property is null (for example, when the device is not attached to a specific controller object).  Normally, two devices on the same controller may not be assigned the same unit number.
 *
 * @return {Any}
 */
(function (backing, connectable, controllerKey, deviceInfo, key, unitNumber) {
	var device = new VcVirtualSCSIPassthrough();
	device = System.getModule("com.vmware.library.vc.vm.spec.config.device").getVirtualDevice(device,backing,connectable,controllerKey,deviceInfo,key,unitNumber);
	return device;
});
