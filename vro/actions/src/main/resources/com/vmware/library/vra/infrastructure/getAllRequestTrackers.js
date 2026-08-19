/**
 * Get all request tracker objects.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:RequestTracker}
 */
(function (host) {
	return VraEntitiesFinder.getRequestTrackers(host)
});
