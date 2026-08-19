/**
 * Get storage profile for a given VMware Cloud Foundation Automation host and id.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 * @param {string} id
 *
 * @return {VRA:StorageProfile}
 */
(function (host, id) {
	return VraEntitiesFinder.getStorageProfile(host, id)
});
