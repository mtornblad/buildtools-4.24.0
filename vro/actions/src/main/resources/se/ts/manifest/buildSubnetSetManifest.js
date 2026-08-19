/**
 * @param {string} name
 * @param {string} namespace
 * @param {string} accessMode - "Public", "Private" eller "PrivateTGW"
 * @param {number} subnetSize
 *
 * @return {Properties}
 */
(function (name, namespace, accessMode, subnetSize) {
    /**
     * Helper: Bygger ett NSX SubnetSet-manifest
     * SubnetSet används för att definiera grupper av subnät med specifika egenskaper.
     * @param {string} name - Namnet på SubnetSet-resursen
     * @param {string} namespace - Supervisor-namespacet
     * @param {string} accessMode - "Public", "Private" eller "PrivateTGW"
     * @param {number} subnetSize - Prefix-längd för subnäten (standard: 16)
     * @returns {Properties} - Det färdiga manifestet som ett Properties-objekt
     */

    // 1. Validera obligatoriska parametrar
    if (!name || !namespace) {
        throw "Saknar obligatoriska parametrar: 'name' och 'namespace' krävs för SubnetSet.";
    }

    // 2. Verifiera accessMode (Samma standard som för Subnet)
    var allowedModes = ["Public", "Private", "PrivateTGW"];
    var finalAccessMode = accessMode || "Public"; 

    if (allowedModes.indexOf(finalAccessMode) === -1) {
        throw "Ogiltigt värde för 'accessMode' (" + finalAccessMode + ") i SubnetSet. Tillåtna värden är: " + allowedModes.join(", ");
    }

    var payload = new Properties();
    payload.put("apiVersion", "crd.nsx.vmware.com/v1alpha1");
    payload.put("kind", "SubnetSet");

    var metadata = new Properties();
    metadata.put("name", name);
    metadata.put("namespace", namespace);
    payload.put("metadata", metadata);

    var spec = new Properties();
    spec.put("accessMode", finalAccessMode);
    spec.put("ipv4SubnetSize", subnetSize || 16);

    // DHCP är normalt Deactivated i dessa miljöer
    var dhcp = new Properties();
    dhcp.put("mode", "DHCPDeactivated");
    spec.put("subnetDHCPConfig", dhcp);

    payload.put("spec", spec);

    System.log("✅ SubnetSet-manifest '" + name + "' byggt med accessMode: " + finalAccessMode);

    return payload;
});
