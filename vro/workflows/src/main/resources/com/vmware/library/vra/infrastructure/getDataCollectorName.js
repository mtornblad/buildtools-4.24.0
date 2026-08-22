/**
 * Get Data collector name for a given host and id.
 * @param {string} id
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {string}
 */
(function (id, host) {
    if (!id || !host) {
        return "";
    }
    if ("vra-onprem" === host.connectionType)
        return "";
    var dataCollector = VraEntitiesFinder.getDataCollector(host, id);
    if (dataCollector)
        return dataCollector.name;
    return "";
});
