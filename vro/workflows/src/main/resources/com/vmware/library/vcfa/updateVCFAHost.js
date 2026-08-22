/**
 * @param {VCFA:Host} vcfaHost
 * @param {string} hostName
 * @param {string} url
 * @param {string} organization
 * @param {string} sessionType
 * @param {SecureString} vcfaApiToken
 * @param {string} apiVersion
 *
 * @return {VCFA:Host}
 */
(function (vcfaHost, hostName, url, organization, sessionType, vcfaApiToken, apiVersion) {
    var hostInfo = {
        name: hostName,
        host: url,
        tenant: organization,
        sessionMode: sessionType,
        apiToken: vcfaApiToken,
        k8sApiVersion:  apiVersion
    };

    VCFAHostManager.update(hostInfo, vcfaHost);
});
