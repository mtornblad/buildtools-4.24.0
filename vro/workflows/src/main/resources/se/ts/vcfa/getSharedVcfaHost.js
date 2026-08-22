/**
 * @return {VCFA:Host}
 */
(function () {
    var sid = System.getModule("se.ts").getConfigurationElementAttributeValue("/TS", "hosts","sharedVcfaHostSid");
    if(!sid) {
        System.error("Attribut /TS/hosts/sharedVcfaHostSid hittades inte");
        throw new Error("Hittade inte attributet /TS/hosts/sharedVcfaHostSid");
    }

    System.debug(`Hittade SID ${sid} för Shared VCFAHost`);

    var host = VCFAHostManager.getHostBySid(sid);
    if(!host) {
        System.error(`Hittade inte VCFA:Host med SID ${sid}`);
        throw new Error(`Hittade inte VCFA:Host med SID ${sid}`);
    }

    System.debug(`Hittade VCFAHost ${host.displayName}`);

    return host;
});
