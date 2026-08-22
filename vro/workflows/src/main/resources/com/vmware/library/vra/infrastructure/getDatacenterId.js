/**
 * Get id for a given cloud proxy.
 * @param {VRA:DataCollector} dataCollector - VMware Cloud Foundation Automation Data Collector
 *
 * @return {string}
 */
(function (dataCollector) {
    if(!dataCollector)
        return 'onprem';

    return dataCollector.dcId;
});
