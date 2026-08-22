/**
 * May not be called directly. The VirtualSCSIController data object type represents a SCSI controller in a virtual machine. 
 * @param {Any} device - One of the VirtualSCSIController types.
 * @param {Any} backing - [Optional] Any valid VirtualDeviceBackingInfo, depend on the device itself.
 * @param {Any} connectable - [Optional] VimVirtualDeviceConnectInfo: Information about restrictions on removing this device while a virtual machine is running. If the device is not removable, then this property is null.
 * @param {number} controllerKey - [Optional] Object key that denotes the controller object for this device. This property contains the key property value of the controller device object.
 * @param {Any} deviceInfo - [Optional] VimDescription: This property provides a label and summary information for the device.
 * @param {number} key - [Optional] This property is a unique key that distinguishes this device from other devices in the same virtual machine. This must be unique. Can only be setted by users at create time
 * @param {number} unitNumber - [Optioanl] Unit number of this device on its controller. This property is null if the controller property is null (for example, when the device is not attached to a specific controller object).  Normally, two devices on the same controller may not be assigned the same unit number.
 * @param {number} busNumber - [Optional] Bus number associated with this controller.
 * @param {boolean} hotAddRemove - [Optional] Setting this flag is optional. Setting this flag to true enables hot adding devices; setting this flag to false disables hot adding.
 * @param {number} scsiCtlrUnitNumber - [Optional] The unit number of the SCSI controller. The SCSI controller sits on its own bus, so this field defines which slot the controller is using.
 * @param {VC:VirtualSCSISharing} sharedBus - Mode for sharing the SCSI bus. The modes are physicalSharing, virtualSharing, and noSharing. See the Sharing data object type for an explanation of these modes.
 *
 * @return {Any}
 */
(function (device, backing, connectable, controllerKey, deviceInfo, key, unitNumber, busNumber, hotAddRemove, scsiCtlrUnitNumber, sharedBus) {
	device = System.getModule("com.vmware.library.vc.vm.spec.config.device").getVirtualController(device,backing,connectable,controllerKey,deviceInfo,key,unitNumber,busNumber);
	if (hotAddRemove != null) {
		device.hotAddRemove = hotAddRemove;
	}
	if (scsiCtlrUnitNumber != null) {
		device.scsiCtlrUnitNumber = scsiCtlrUnitNumber;
	}
	device.sharedBus = VcVirtualSCSISharing.fromString(sharedBus.name);
	return device;
});
