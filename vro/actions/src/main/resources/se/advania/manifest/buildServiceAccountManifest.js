/**
 * Helper: Bygger ett Kubernetes ServiceAccount-manifest
 * @param {string} name - Namnet på ServiceAccount-resursen
 * @param {string} namespace - Namnet på namespacet
 *
 * @return {Properties}
 */
(function (name, namespace) {
	// 1. Validera obligatoriska parametrar
	if (!name) throw "Saknar obligatorisk parameter 'name'";
	if (!namespace) throw "Saknar obligatorisk parameter 'namespace'";

	var payload = new Properties();
	payload.put("apiVersion", "v1");
	payload.put("kind", "ServiceAccount");

	var metadata = new Properties();
	metadata.put("name", name);
	metadata.put("namespace", namespace); // Explicit Intent
	payload.put("metadata", metadata);

	System.log("ServiceAccount-manifest '" + name + "' byggt.");

	return payload;
});
