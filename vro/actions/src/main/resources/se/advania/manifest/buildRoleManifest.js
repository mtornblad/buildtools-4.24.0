/**
 * Helper: Bygger ett Kubernetes Role-manifest
 * @param {string} name - Namnet på Role-resursen
 * @param {string} namespace - Namnet på namespacet
 * @param {Array/Properties} rules - Array med regler (rules) för rollen
 *
 * @return {Properties}
 */
(function (name, namespace, rules) {
	// 1. Validera obligatoriska parametrar
	if (!name || !namespace) {
		throw "Saknar obligatoriska parametrar: 'name' och 'namespace' krävs för Role.";
	}

	var payload = new Properties();
	payload.put("apiVersion", "rbac.authorization.k8s.io/v1");
	payload.put("kind", "Role");

	var metadata = new Properties();
	metadata.put("name", name);
	metadata.put("namespace", namespace); // Explicit Intent
	payload.put("metadata", metadata);

	// Inject rules (defaulta till tom lista om inga är medskickade)
	if (rules && rules.length > 0) {
		payload.put("rules", rules);
	} else {
		payload.put("rules", []);
	}

	System.log("Role-manifest '" + name + "' byggt.");

	return payload;
});
