/**
 * @return {REST:RESTHost}
 * @tag rest
 * @tag ads
 */
(function () {
    /**
     * Hämtar REST-host för ADS
     * 
     * @returns {RESTHost} REST-host för ADS.
     */

    var id = System.getModule("se.ts").getConfigurationElementAttributeValue("/TS", "hosts","adsRestHostId");
    if(!id) {
        System.error("Hittade inte id för ADS rest host i konfigurationen /TS/hosts");
        throw new Error("Hittade inte id för ADS Rest host");
    }
    var host = RESTHostManager.getHost(id);
    if(!host) {
        System.error("Kunde inte ladda ADS Rest Host med id "+id);
        throw new Error("Hittade inte ADS Rest host med id "+id);
    }
    return host;
});
