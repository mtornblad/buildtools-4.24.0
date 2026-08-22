/**
 * @return {VCFA:Host}
 * @tag se.ts.vcfa
 */
(function () {
    var sid = System.getModule("se.ts").getConfigurationElementAttributeValue("/TS", "hosts","perUserVcfaHostSid");
    if(!sid) {
        System.error("Attribut /TS/hosts/perUserVcfaHostSid hittades inte");
        throw new Error("Hittade inte attributet /TS/hosts/perUserVcfaHostSid");
    }

    System.debug(`Hittade SID ${sid} för PerUser VCFAHost`);

    var host = VCFAHostManager.getHostBySid(sid);
    if(!host) {
        System.error(`Hittade inte VCFA:Host med SID ${sid}`);
        throw new Error(`Hittade inte VCFA:Host med SID ${sid}`);
    }

    System.debug(`Hittade VCFAHost ${host.displayName}`);

    return host;
});
