/**
 * @param {string} name
 * @param {string} namespace
 * @param {string} configData
 *
 * @return {Properties}
 */
(function (name, namespace, configData) {
    /**
     * Helper: Bygger ett K8s ConfigMap-manifest
     * @param {string} name - Namnet
     * @param {string} namespace - Namespacet
     * @param {Properties} configData - Nyckel-värde par med konfiguration
     * @returns {Properties}
     */

    if (!name || !namespace || !configData) throw "Saknar parametrar.";

    var payload = new Properties();
    payload.put("apiVersion", "v1");
    payload.put("kind", "ConfigMap");

    var metadata = new Properties();
    metadata.put("name", name);
    metadata.put("namespace", namespace);
    payload.put("metadata", metadata);

    var data = new Properties();
    var keys = configData.keys;
    for (var i = 0; i < keys.length; i++) {
        data.put(keys[i], String(configData.get(keys[i])));
    }
    payload.put("data", data);

    System.log("✅ ConfigMap '" + name + "' byggd.");
    return payload;
});
