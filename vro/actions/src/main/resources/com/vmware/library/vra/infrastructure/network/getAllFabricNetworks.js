/**
 * Get all Fabric Networks for a given VMware Cloud Foundation Automation host.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:FabricNetwork}
 */
(function (host) {
	return VraEntitiesFinder.getFabricNetworks(host);
});
