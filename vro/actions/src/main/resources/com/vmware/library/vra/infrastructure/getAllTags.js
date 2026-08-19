/**
 * Get Tags for a given host.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:Tag}
 */
(function (host) {
    var tagsList = new Array();
    if(!host){
        return tagsList;
    }

    return VraEntitiesFinder.getTags(host);
});
