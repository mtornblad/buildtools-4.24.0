/**
 * Get Data Collectors (Cloud Proxy) for a given host.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 * @param {boolean} isDisabledDataCollector - isDisabledDataCollector
 *
 * @return {Array/VRA:DataCollector}
 */
(function (host, isDisabledDataCollector) {
    var dataCollectorListResponse = new Array();
    if(!host){
        System.error("Host cannot be null");
        return dataCollectorListResponse;
    }
    if(host.connectionType == 'vra-onprem'){
        System.debug("Host connectionType is  - vra-onprem, No cloud proxy is present.");
        return dataCollectorListResponse;
    }
    return VraEntitiesFinder.getDataCollectors(host, isDisabledDataCollector);
});
