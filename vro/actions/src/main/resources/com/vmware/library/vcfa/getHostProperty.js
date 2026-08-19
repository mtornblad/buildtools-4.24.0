/**
 * @param {VCFA:Host} host
 * @param {string} property
 *
 * @return {string}
 */
(function (host, property) {
    switch (property) {
        case "name": return host.name;
        case "sessionMode": return host.sessionMode;
        case "tenant": return host.tenant;
        case "k8sApiversion": return host.k8sApiVersion;
        case "host": return host.host;
    }
    return "";
});
