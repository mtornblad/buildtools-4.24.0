/**
 * Get request tracker object for a given id.
 * @param {string} trackerId
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {VRA:RequestTracker}
 */
(function (trackerId, host) {
	return VraEntitiesFinder.getRequestTracker(host, trackerId);
});
