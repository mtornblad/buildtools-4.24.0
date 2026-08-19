/**
 * The virtual Ethernet card legacy backing class. 
 * @param {string} deviceName - The name of the device on the host system.
 *
 * @return {Any}
 */
(function (deviceName) {
	if (deviceName == null) throw "ReferenceError: deviceName cannot be null";
	var backing = new VcVirtualEthernetCardLegacyNetworkBackingInfo();
	backing.deviceName = deviceName;
	return backing;
});
