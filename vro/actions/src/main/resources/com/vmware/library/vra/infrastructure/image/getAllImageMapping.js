/**
 * Get all image mapping for a given VMware Cloud Foundation Automation host.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/string}
 */
(function (host) {
    if(!host)
        return null;
    return VraEntitiesFinder.getAllImageMapping(host)
});
