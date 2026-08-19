/**
 * The virtual Ethernet card backing class. (uses Distributed Virtual Portgroup as input instead of VC:Network object)
 * @param {string} deviceName - The name of the device on the host system.
 * @param {VC:DistributedVirtualPortgroup} network - Reference to the network managed object to which this backing applies. This is not used during configuration.
 *
 * @return {Any}
 */
(function (deviceName, network) {
	if (deviceName == null) {
		deviceName = network.name;
	}
	var connection = new VcDistributedVirtualSwitchPortConnection();
	connection.PortgroupKey = network.key;
	connection.SwitchUuid = network.config.distributedVirtualSwitch.uuid;
	backing = new VcVirtualEthernetCardDistributedVirtualPortBackingInfo();
	backing.Port = connection;

	return backing;
});
