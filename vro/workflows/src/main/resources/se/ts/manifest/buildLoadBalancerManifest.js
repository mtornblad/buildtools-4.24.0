/**
 * @param {string} name
 * @param {string} namespace
 * @param {string} vpcName
 * @param {string} region
 *
 * @return {Properties}
 */
(function (name, namespace, vpcName, region) {
    /**
     * Helper: Bygger ett NSX LoadBalancer-manifest (VCF 9)
     * Aktiverar Load BalbuildLoadBalancerManifest$0ancer-kapacitet för en specifik VPC.
     * @param {string} name - Namnet på LoadBalancer-resursen
     * @param {string} namespace - Supervisor-namespacet
     * @param {string} vpcName - Namnet på den VPC som ska få LB-stöd
     * @param {string} region - Region (standard: "orebro")
     * @returns {Properties} - Det färdiga manifestet som ett Properties-objekt
     */

    // 1. Validera obligatoriska parametrar
    if (!name || !namespace || !vpcName) {
        throw "Saknar obligatoriska parametrar: 'name', 'namespace' och 'vpcName' krävs för LoadBalancer.";
    }

    var payload = new Properties();
    payload.put("apiVersion", "vpc.nsx.vmware.com/v1alpha1");
    payload.put("kind", "LoadBalancer");

    // 2. Metadata - Vi inkluderar namespace för att Apply-motorn ska kunna bygga rätt URL
    var metadata = new Properties();
    metadata.put("name", name);
    metadata.put("namespace", namespace);
    payload.put("metadata", metadata);

    // 3. Specifikation
    var spec = new Properties();
    spec.put("vpcName", vpcName);
    spec.put("regionName", region || "orebro");

    payload.put("spec", spec);

    System.log("✅ LoadBalancer-manifest '" + name + "' byggt för VPC '" + vpcName + "'.");

    return payload;
});
