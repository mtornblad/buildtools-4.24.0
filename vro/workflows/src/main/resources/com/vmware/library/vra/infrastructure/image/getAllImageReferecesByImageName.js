/**
 * Get all image references for a given host and image name. 
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 * @param {string} image
 *
 * @return {Array/string}
 */
(function (host, image) {
    if(!host || !image)
        return null
    return VraEntitiesFinder.getAllImageReferencesByImage(host, image)
});
