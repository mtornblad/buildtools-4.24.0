/**
 * Get Image profile for a given VMware Cloud Foundation Automation host and id.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 * @param {string} id
 *
 * @return {VRA:ImageProfile}
 */
(function (host, id) {
	return VraEntitiesFinder.getImageProfile(host, id)
});
