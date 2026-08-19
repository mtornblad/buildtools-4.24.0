/**
 * Get all Block Devices for a given VMware Cloud Foundation Automation host.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:BlockDevice}
 */
(function (host) {
	return VraEntitiesFinder.getBlockDevices(host);
});
