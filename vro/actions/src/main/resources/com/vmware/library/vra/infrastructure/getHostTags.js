/**
 * Get All Host Tags.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:Tag}
 */
(function (host) {
    if (!host) {
        return new Array();
    }

    return VraEntitiesFinder.getTags(host);
});
