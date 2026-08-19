/**
 * Get vSphere Cloud account for a given host and id.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 * @param {string} id
 *
 * @return {VRA:CloudAccountVsphere}
 */
(function (host, id) {
    if(!host || id == null || id == ''){
        return null;
    }
    return VraEntitiesFinder.getVsphereCloudAccount(host, id);
});
