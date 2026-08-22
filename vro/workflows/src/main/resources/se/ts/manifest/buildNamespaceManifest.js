/**
 * @param {string} name
 *
 * @return {Properties}
 */
(function (name) {
	/**
	 * Helper: Bygger ett K8s Service-manifest
	 * @param {string} name - Namespacet
	 * @returns {Properties}
	 */

	if (!name ) throw "Saknar parametrar.";

	var payload = new Properties();
	payload.put("apiVersion", "v1");
	payload.put("kind", "Namespace");

	var metadata = new Properties();
	metadata.put("name", name);
	payload.put("metadata", metadata);


	System.log("Namesapce-manifest '" + name + "' byggt.");
	return payload;
});
