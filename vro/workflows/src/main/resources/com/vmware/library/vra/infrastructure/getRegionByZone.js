/**
 * Get Cloud Zone region
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 * @param {VRA:Zone} zone - VMware Cloud Foundation Automation Zone
 *
 * @return {string}
 */
(function (host, zone) {
    if(!host || !zone){
        System.error("Host and Zone are required fields.")
        return null;
    }
    return VraEntitiesFinder.getCloudZoneRegionByZone(host, zone);
});
