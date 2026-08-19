/**
 * Get all image references for a given host and flavor name.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 * @param {string} flavor
 *
 * @return {Array/string}
 */
(function (host, flavor) {
    if(!host || !flavor)
        return null;
    return VraEntitiesFinder.getAllFlavorReferencesByFlavor(host, flavor)
});
