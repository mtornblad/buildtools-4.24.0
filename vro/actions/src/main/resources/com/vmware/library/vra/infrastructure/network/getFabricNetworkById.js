/**
 * Get Fabric Network for a given VMware Cloud Foundation Automation host and id.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 * @param {string} id
 *
 * @return {VRA:FabricNetwork}
 */
(function (host, id) {
	return VraEntitiesFinder.getFabricNetwork(host, id);
});
