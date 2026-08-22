/**
 * Get Data collector for a given host and id.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 * @param {string} dataCollectorId - Data Collector Id
 *
 * @return {VRA:DataCollector}
 */
(function (host, dataCollectorId) {
    if(host == null || dataCollectorId == null || dataCollectorId == ''){
        System.error("Host or dataCollecotrId is not available.");
        return null;
    }

    if(host.connectionType == 'vra-onprem'){
        System.debug("Host connectionType is  - vra-onprem, No DataCollectorId is present.");
        return null;
    }

    return VraEntitiesFinder.getDataCollector(host, dataCollectorId);
});
