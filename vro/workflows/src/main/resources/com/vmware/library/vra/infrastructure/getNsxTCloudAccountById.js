/**
 * Get NSX-T Cloud account for a given host and id.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 * @param {string} nsxtId - NSX-T Id
 *
 * @return {VRA:CloudAccountNsxT}
 */
(function (host, nsxtId) {
    if(!host || !nsxtId){
        return null;
    }
    return VraEntitiesFinder.getNsxTCloudAccount(host, nsxtId);
});
