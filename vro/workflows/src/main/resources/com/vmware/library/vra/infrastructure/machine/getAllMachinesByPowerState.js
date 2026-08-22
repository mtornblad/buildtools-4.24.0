/**
 * Get All Machines By Power State Filter
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host Object
 * @param {string} state - Power State e.g. ON, OFF etc.
 *
 * @return {Array/VRA:Machine}
 */
(function (host, state) {
	return VraEntitiesFinder.getMachines(host, "powerState eq '" + state + "'");
});
