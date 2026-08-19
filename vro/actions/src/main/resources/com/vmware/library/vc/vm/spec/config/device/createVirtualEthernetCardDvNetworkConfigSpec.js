/**
 * Create a new VimVirtualDeviceConfigSpec for a VimVirtualEthernetCardNetworkBackingInfo
 * The virtual Ethernet card backing class. 
 * @param {VC:DistributedVirtualPortgroup} dvPortgroup
 * @param {string} macAddress
 *
 * @return {Any}
 */
(function (dvPortgroup, macAddress) {
	// Create connectable info for dvPortgroup
	var connectInfo = new VcVirtualDeviceConnectInfo();
	connectInfo.allowGuestControl = false;
	connectInfo.connected = false;
	connectInfo.startConnected = true;
	// Create Network BackingInfo
	var dvsPortConnection = new VcDistributedVirtualSwitchPortConnection();
	var dvSwitch = VcPlugin.convertToVimManagedObject(dvPortgroup, dvPortgroup.config.distributedVirtualSwitch);
	dvsPortConnection.switchUuid = dvSwitch.uuid;
	dvsPortConnection.portgroupKey = dvPortgroup.key;

	var netBackingInfo = new VcVirtualEthernetCardDistributedVirtualPortBackingInfo() ;
	netBackingInfo.port = dvsPortConnection;

	//new VimVirtualEthernetCardNetworkBackingInfo();
	//netBackingInfo.deviceName = dvPortGroup.name;

	// Create VirtualNetwork
	var vNetwork = new VcVirtualPCNet32();
	vNetwork.backing = netBackingInfo;
	vNetwork.key = 0;
	vNetwork.unitNumber = 0;
	if ( macAddress != null  &&  macAddress != "" )  {
		vNetwork.addressType = "Manual";
		vNetwork.macAddress = macAddress;
	}
	else  {
		vNetwork.addressType = "Generated";
	}
	vNetwork.connectable = connectInfo;
	// Create Network ConfigSpec
	var deviceConfigSpec = new VcVirtualDeviceConfigSpec();
	deviceConfigSpec.device = vNetwork;
	deviceConfigSpec.operation = VcVirtualDeviceConfigSpecOperation.add;

	return deviceConfigSpec;
});
