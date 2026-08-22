/**
 * @param {string} hostName
 * @param {string} url
 * @param {string} organization
 * @param {string} sessionType
 * @param {SecureString} vcfaApiToken
 * @param {string} apiVersion
 * @param {boolean} persist
 *
 * @return {VCFA:Host}
 */
(function (hostName, url, organization, sessionType, vcfaApiToken, apiVersion, persist) {
    var hostInfo = {
        name: hostName,
        host: url,
        tenant: organization,
        sessionMode: sessionType, 
        apiToken: vcfaApiToken,
        k8sApiVersion:  apiVersion
    };

    if (persist) {
        var id = VCFAHostManager.save(hostInfo);
        return Server.findForType("VCFA:Host", id);
    }
    return VCFAHostManager.createHost(hostInfo);
});
