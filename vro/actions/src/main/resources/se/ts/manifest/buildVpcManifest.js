/**
 * @param {string} name
 * @param {string} namespace
 * @param {string} region
 * @param {Array/string} privateIPs
 * @param {string} description
 *
 * @return {Properties}
 */
(function (name, namespace, region, privateIPs, description) {
    /**
     * Helper: Bygger ett NSX VPC-manifest (VCF 9)
     * @param {string} name - Namnet på VPC:n
     * @param {string} namespace - Supervisor-namespacet
     * @param {string} region - Region (standard: "orebro")
     * @param {Array/string} privateIPs - CIDR-block, t.ex. ["192.168.100.0/24"]
     * @param {string} description - Beskrivning av VPC:n
     * @returns {Properties} - Det färdiga manifestet
     */

    if (!name || !namespace) throw "Saknar obligatoriska parametrar (name, namespace)";

    var payload = new Properties();
    payload.put("apiVersion", "vpc.nsx.vmware.com/v1alpha1");
    payload.put("kind", "VPC");

    var metadata = new Properties();
    metadata.put("name", name);
    metadata.put("namespace", namespace);
    payload.put("metadata", metadata);

    var spec = new Properties();
    spec.put("regionName", region || "orebro");
    spec.put("description", description || "VPC skapad via vRO Automation");

    // Hantera privateIPs (måste vara en array i K8s)
    var ipList = [];
    if (privateIPs) {
        if (Array.isArray(privateIPs)) {
            ipList = privateIPs;
        } else {
            ipList.push(String(privateIPs));
        }
    } else {
        ipList.push("192.168.100.0/24"); // Default fallback
    }
    spec.put("privateIPs", ipList);

    // Vi stänger av LB-endpoint som standard för att spara resurser om det inte efterfrågas
    var lbEndpoint = new Properties();
    lbEndpoint.put("enabled", false);
    spec.put("loadBalancerVPCEndpoint", lbEndpoint);

    payload.put("spec", spec);

    System.log("✅ VPC-manifest '" + name + "' byggt.");
    return payload;
});
