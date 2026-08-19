/**
 * Create a new VimVirtualDeviceConfigSpec for a VimVirtualFloppyRemoteDeviceBackingInfo
 * The data object type for remote device backing of a virtual floppy drive. 
 * @return {Any}
 */
(function () {
	// Connectable info for floppy
	var connectInfo = new VcVirtualDeviceConnectInfo();
	connectInfo.allowGuestControl = true;
	connectInfo.connected = false;
	connectInfo.startConnected = false;
	// Create floppy BackingInfo
	var backingInfo = new VcVirtualFloppyRemoteDeviceBackingInfo();
	backingInfo.deviceName = "/dev/fd0";
	var floppy = new VcVirtualFloppy();
	floppy.backing = backingInfo;
	floppy.unitNumber = 0;
	floppy.connectable = connectInfo;
	// Create floppy ConfigSpec
	var deviceConfigSpec = new VcVirtualDeviceConfigSpec();
	deviceConfigSpec.device = floppy;
	deviceConfigSpec.operation = VcVirtualDeviceConfigSpecOperation.add;

	return deviceConfigSpec;
});
