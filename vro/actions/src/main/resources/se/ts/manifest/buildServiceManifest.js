/**
 * @param {string} name
 * @param {string} namespace
 * @param {string} selectorApp
 * @param {number} port
 * @param {number} targetPort
 * @param {string} serviceType - ClusterIP" (standard) eller "LoadBalancer
 *
 * @return {Properties}
 */
(function (name, namespace, selectorApp, port, targetPort, serviceType) {
	/**
	 * Helper: Bygger ett K8s Service-manifest
	 * @param {string} name - Namnet på servicen
	 * @param {string} namespace - Namespacet
	 * @param {string} selectorApp - Värdet på 'app' labeln vi ska peka på
	 * @param {number} port - Porten som servicen exponerar
	 * @param {number} targetPort - Porten på själva podden
	 * @param {string} serviceType - "ClusterIP" (standard) eller "LoadBalancer"
	 * @returns {Properties}
	 */

	if (!name || !namespace || !selectorApp || !port) throw "Saknar parametrar.";

	var payload = new Properties();
	payload.put("apiVersion", "v1");
	payload.put("kind", "Service");

	var metadata = new Properties();
	metadata.put("name", name);
	metadata.put("namespace", namespace);
	payload.put("metadata", metadata);

	var spec = new Properties();
	spec.put("type", serviceType || "ClusterIP");

	// Selector
	var selector = new Properties();
	selector.put("app", selectorApp);
	spec.put("selector", selector);

	// Ports
	var portObj = new Properties();
	portObj.put("protocol", "TCP");
	portObj.put("port", port);
	portObj.put("targetPort", targetPort || port);
	spec.put("ports", [portObj]);

	payload.put("spec", spec);

	System.log("✅ Service-manifest '" + name + "' byggt.");
	return payload;
});
