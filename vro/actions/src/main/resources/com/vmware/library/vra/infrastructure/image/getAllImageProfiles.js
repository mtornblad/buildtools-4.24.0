/**
 * Get all image profiles for a given VMware Cloud Foundation Automation host.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:ImageProfile}
 */
(function (host) {
	return VraEntitiesFinder.getImageProfiles(host)
});
