/**
 * Get NSX-V Cloud account for a given host and id.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 * @param {string} nsxvId - NSX-V Id
 *
 * @return {VRA:CloudAccountNsxT}
 */
(function (host, nsxvId) {
    if(!host || !nsxvId){
        return null;
    }
    return VraEntitiesFinder.getNsxVCloudAccount(host, nsxvId);
});
