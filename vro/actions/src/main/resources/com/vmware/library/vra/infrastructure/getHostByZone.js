/**
 * Get Host for a given zone.
 * @param {VRA:Zone} zone - VMware Cloud Foundation Automation Zone
 *
 * @return {VRA:Host}
 */
(function (zone) {
    if(zone == null){
        return;
    }
    var host = zone.host;
    return host;
});
