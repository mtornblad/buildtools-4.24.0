/**
 * VirtualController is the base data object type for a device controller in a virtual machine. VirtualController extends VirtualDevice to inherit general information about a controller (such as name and description), and to allow controllers to appear in a generic list of virtual devices. 
 * @param {Any} device - One of the VirtualController types.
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
(function (device, backing, connectable, controllerKey, deviceInfo, key, unitNumber, addressType, macAddress, wakeOnLanEnabled) {
	device = System.getModule("com.vmware.library.vc.vm.spec.config.device").getVirtualDevice(device,backing,connectable,controllerKey,deviceInfo,key,unitNumber);
	if (addressType != null) {
		if (addressType == "Manual" || addressType == "Generated" || addressType == "Assigned") {
			device.addressType = addressType;
		}
		else {
			throw "EvalError: addressType value must be 'Manual', 'Generated' or 'Assigned'";
		}	
	}
	if (macAddress != null) {
		device.macAddress = macAddress;
	}
	if (wakeOnLanEnabled != null) {
		device.wakeOnLanEnabled = wakeOnLanEnabled;
	}
	return device;
});
