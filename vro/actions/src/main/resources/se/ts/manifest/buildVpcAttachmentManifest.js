/**
 * @param {string} name
 * @param {string} namespace
 * @param {string} vpcName
 * @param {string} connectivityProfile
 *
 * @return {Properties}
 */
(function (name, namespace, vpcName, connectivityProfile) {
	/**
	 * Helper: Bygger ett NSX VPCAttachment-manifest (VCF 9)
	 * Kopplar en VPC till en Connectivity Profile för extern routing.
	 * @param {string} name - Namnet på attachmenten (t.ex. "vpc-uplink")
	 * @param {string} namespace - Supervisor-namespacet
	 * @param {string} vpcName - Namnet på VPC:n som ska kopplas
	 * @param {string} connectivityProfile - Profilen (standard: "default@orebro")
	 * @returns {Properties}
	 */

	if (!name || !namespace || !vpcName) throw "Saknar parametrar.";

	var payload = new Properties();
	payload.put("apiVersion", "vpc.nsx.vmware.com/v1alpha1");
	payload.put("kind", "VPCAttachment");

	var metadata = new Properties();
	metadata.put("name", name);
	metadata.put("namespace", namespace);
	payload.put("metadata", metadata);

	var spec = new Properties();
	spec.put("vpcName", vpcName);
	spec.put("connectivityProfile", connectivityProfile || "default@orebro");

	payload.put("spec", spec);

	System.log("✅ VPCAttachment '" + name + "' för VPC '" + vpcName + "' byggt.");
	return payload;
});
