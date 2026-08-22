/**
 * Get all machine objects for a Host.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:Machine}
 */
(function (host) {
	return VraEntitiesFinder.getMachines(host)
});
