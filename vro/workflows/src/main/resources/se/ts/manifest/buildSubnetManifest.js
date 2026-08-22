/**
 * @param {string} name
 * @param {string} namespace
 * @param {string} vpcName
 * @param {string} accessMode - "Public", "Private" eller "PrivateTGW"
 * @param {string} subnetSize
 *
 * @return {Properties}
 */
(function (name, namespace, vpcName, accessMode, subnetSize) {
    /**
     * Helper: Bygger ett NSX Subnet-manifest
     * @param {string} name - Namnet på subnätet
     * @param {string} namespace - Supervisor-namespacet
     * @param {string} vpcName - Namnet på den VPC subnätet tillhör
     * @param {string} accessMode - "Public", "Private" eller "PrivateTGW"
     * @param {number} subnetSize - Prefix-längd (standard: 16)
     * @returns {Properties}
     */

    // 1. Validera obligatoriska parametrar
    if (!name || !namespace || !vpcName) {
        throw "Saknar obligatoriska parametrar: 'name', 'namespace' och 'vpcName' krävs.";
    }

    // 2. Verifiera accessMode
    var allowedModes = ["Public", "Private", "PrivateTGW"];
    var finalAccessMode = accessMode || "Public"; // Defaultar till Public om inget anges

    if (allowedModes.indexOf(finalAccessMode) === -1) {
        throw "Ogiltigt värde för 'accessMode' (" + finalAccessMode + "). Tillåtna värden är: " + allowedModes.join(", ");
    }

    var payload = new Properties();
    payload.put("apiVersion", "vpc.nsx.vmware.com/v1alpha1");
    payload.put("kind", "Subnet");

    var metadata = new Properties();
    metadata.put("name", name);
    metadata.put("namespace", namespace);
    payload.put("metadata", metadata);

    var spec = new Properties();
    spec.put("vpcName", vpcName);
    spec.put("accessMode", finalAccessMode);
    spec.put("ipv4SubnetSize", subnetSize || 16);

    // DHCP är oftast Deactivated i VKS-miljöer då noderna hanterar IP via operatören
    var dhcp = new Properties();
    dhcp.put("mode", "DHCPDeactivated");
    spec.put("subnetDHCPConfig", dhcp);

    payload.put("spec", spec);

    System.log("✅ Subnet-manifest '" + name + "' byggt med accessMode: " + finalAccessMode);
    return payload;
});
