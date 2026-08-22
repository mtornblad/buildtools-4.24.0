/**
 * Get all storage profiles for a given VMware Cloud Foundation Automation host.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:StorageProfile}
 */
(function (host) {
	return VraEntitiesFinder.getStorageProfiles(host)
});
