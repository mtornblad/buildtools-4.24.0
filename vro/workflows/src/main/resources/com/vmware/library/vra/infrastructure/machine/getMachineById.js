/**
 * Get Machine object for a given id.
 * @param {string} machineId
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {VRA:Machine}
 */
(function (machineId, host) {
	return VraEntitiesFinder.getMachine(host, machineId);
});
