/**
 * This data object type defines a Super IO Controller for floppy drives, parallel ports, and serial ports. 
 * @param {Any} backing - [Optional] Any valid VirtualDeviceBackingInfo, depend on the device itself.
 * @param {Any} connectable - [Optional] VimVirtualDeviceConnectInfo: Information about restrictions on removing this device while a virtual machine is running. If the device is not removable, then this property is null.
 * @param {number} controllerKey - [Optional] Object key that denotes the controller object for this device. This property contains the key property value of the controller device object.
 * @param {Any} deviceInfo - [Optional] VimDescription: This property provides a label and summary information for the device.
 * @param {number} key - [Optional] This property is a unique key that distinguishes this device from other devices in the same virtual machine. This must be unique. Can only be setted by users at create time
 * @param {number} unitNumber - [Optioanl] Unit number of this device on its controller. This property is null if the controller property is null (for example, when the device is not attached to a specific controller object).  Normally, two devices on the same controller may not be assigned the same unit number.
 * @param {number} busNumber - [Optional] Bus number associated with this controller.
 * @param {boolean} autoConnectDevices - [Optional] Flag to indicate whether or not the ability to hot plug devices is enabled on this controller.
 *
 * @return {Any}
 */
(function (backing, connectable, controllerKey, deviceInfo, key, unitNumber, busNumber, autoConnectDevices) {
	var device = new VcVirtualUSBController();
	device = System.getModule("com.vmware.library.vc.vm.spec.config.device").getVirtualController(device,backing,connectable,controllerKey,deviceInfo,key,unitNumber,busNumber);
	if (autoConnectDevices != null) {
		device.autoConnectDevices = autoConnectDevices;
	}
	return device;
});
