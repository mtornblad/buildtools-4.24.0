/**
 * 
 *         The VcVirtualSriovEthernetCard data object defines the properties of an SR-IOV enabled Ethernet card attached to a virtual machine.
 * @param {Any} backing - [Optional] Any valid VirtualDeviceBackingInfo, depend on the device itself.
 * @param {Any} connectable - [Optional] VimVirtualDeviceConnectInfo: Information about restrictions on removing this device while a virtual machine is running. If the device is not removable, then this property is null.
 * @param {number} controllerKey - [Optional] Object key that denotes the controller object for this device. This property contains the key property value of the controller device object.
 * @param {Any} deviceInfo - [Optional] VimDescription: This property provides a label and summary information for the device.
 * @param {number} key - [Optional] This property is a unique key that distinguishes this device from other devices in the same virtual machine. This must be unique. Can only be setted by users at create time
 * @param {number} unitNumber - [Optional] Unit number of this device on its controller. This property is null if the controller property is null (for example, when the device is not attached to a specific controller object).  Normally, two devices on the same controller may not be assigned the same unit number.
 * @param {string} addressType - [Optional] MAC address type.  Valid values for address type are: Manual  Statically assigned MAC address.  Generated  Automatically generated MAC address.  Assigned  MAC address assigned by VirtualCenter.
 * @param {string} macAddress - [Optional] MAC address assigned to the virtual network adapter. Clients can set this property to any of the allowed address types. The server might override the specified value for "Generated" or "Assigned" if it does not fall in the right ranges or is determined to be a duplicate.
 * @param {boolean} wakeOnLanEnabled - [Optional] Indicates whether wake-on-LAN is enabled on this virtual network adapter. Clients can set this property to selectively enable or disable wake-on-LAN.
 *
 * @return {Any}
 */
(function (backing, connectable, controllerKey, deviceInfo, key, unitNumber, addressType, macAddress, wakeOnLanEnabled) {
	var device = new VcVirtualSriovEthernetCard();
	device = System.getModule("com.vmware.library.vc.vm.spec.config.device").getVirtualEthernetCard(device,backing,connectable,controllerKey,deviceInfo,key,unitNumber,addressType,macAddress,wakeOnLanEnabled);
	return device;
});
