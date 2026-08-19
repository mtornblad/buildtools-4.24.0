/**
 * Get cloud zones for a given host.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:Zone}
 */
(function (host) {
    if(!host){
        return null;
    }

    return VraEntitiesFinder.getCloudZones(host);

});
