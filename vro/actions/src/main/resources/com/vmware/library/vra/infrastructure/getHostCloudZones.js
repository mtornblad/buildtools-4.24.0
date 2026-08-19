/**
 * Gets all cloud zones related to a host by taking Host as input.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:Zone}
 */
(function (host) {
    var result = new Array();
    if (!host) {
        return result;
    }
    var cloudZones = VraEntitiesFinder.getCloudZones(host);
    if (cloudZones && cloudZones.length > 0) {
        result = cloudZones
    }
    System.debug("Host '" + host.name + "' has '" + result.length + "' cloud zones.");

    return result;
});
