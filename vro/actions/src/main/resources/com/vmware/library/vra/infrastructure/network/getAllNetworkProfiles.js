/**
 * Get all network profiles for a given VMware Cloud Foundation Automation host.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:NetworkProfile}
 */
(function (host) {
	return VraEntitiesFinder.getNetworkProfiles(host);
});
