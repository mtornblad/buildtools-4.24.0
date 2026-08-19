/**
 * The virtual Ethernet card backing class. 
 * @param {string} deviceName - The name of the device on the host system.
 * @param {VC:Network} network - Reference to the network managed object to which this backing applies. This is not used during configuration.
 *
 * @return {Any}
 */
(function (deviceName, network) {
	if (deviceName == null) 
		deviceName = network.name;
		
	var backing = new VcVirtualEthernetCardNetworkBackingInfo();
	backing.deviceName = deviceName;
	//backing.network = network.reference; Not used during configuration
	return backing;
});
