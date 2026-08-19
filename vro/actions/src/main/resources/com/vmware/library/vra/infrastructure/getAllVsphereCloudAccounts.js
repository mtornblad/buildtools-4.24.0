/**
 * Get vSphere cloud account for a given host.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:CloudAccountVsphere}
 */
(function (host) {
    if(!host){
        return null;
    }
    return VraEntitiesFinder.getVsphereCloudAccounts(host);
});
