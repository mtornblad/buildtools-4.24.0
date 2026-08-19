/**
 * Get all flavor profiles for a given VMware Cloud Foundation Automation host.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:FlavorProfile}
 */
(function (host) {
	return VraEntitiesFinder.getFlavorProfiles(host)
});
