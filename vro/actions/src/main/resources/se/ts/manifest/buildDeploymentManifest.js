/**
 * @param {string} name
 * @param {string} namespace
 * @param {number} replicas
 * @param {string} image
 * @param {number} containerPort
 * @param {Properties} labels
 *
 * @return {Properties}
 */
(function (name, namespace, replicas, image, containerPort, labels) {
    /**
     * Helper: Bygger ett K8s Deployment-manifest (Properties/JSON-blob)
     * @param {string} name - Namnet på deploymenten
     * @param {string} namespace - Namespacet den ska bo i
     * @param {number} replicas - Antal instanser (standard: 1)
     * @param {string} image - Container-image
     * @param {number} containerPort - Porten appen lyssnar på
     * @param {Properties} labels - (Frivillig) Etiketter för metadata och selector
     * @returns {Properties} - Det färdiga manifestet
     */

    if (!name || !namespace || !image) throw "Saknar obligatoriska parametrar (name, namespace, image)";

    var payload = new Properties();
    payload.put("apiVersion", "apps/v1");
    payload.put("kind", "Deployment");

    // Metadata
    var metadata = new Properties();
    metadata.put("name", name);
    metadata.put("namespace", namespace);

    var labelsObj = new Properties();
    labelsObj.put("app", name);
    if (labels) {
        var keys = labels.keys;
        for (var i = 0; i < keys.length; i++) {
            labelsObj.put(keys[i], String(labels.get(keys[i])));
        }
    }
    metadata.put("labels", labelsObj);
    payload.put("metadata", metadata);

    // Spec
    var spec = new Properties();
    spec.put("replicas", replicas || 1);

    // Selector (viktigt för Deployments)
    var selector = new Properties();
    var matchLabels = new Properties();
    matchLabels.put("app", name);
    selector.put("matchLabels", matchLabels);
    spec.put("selector", selector);

    // Template (Pod definition)
    var template = new Properties();
    var templateMetadata = new Properties();
    var templateLabels = new Properties();
    templateLabels.put("app", name);
    templateMetadata.put("labels", templateLabels);
    template.put("metadata", templateMetadata);

    var templateSpec = new Properties();
    var container = new Properties();
    container.put("name", name + "-container");
    container.put("image", image);

    if (containerPort) {
        var portObj = new Properties();
        portObj.put("containerPort", containerPort);
        var portsArray = [portObj];
        container.put("ports", portsArray);
    }

    templateSpec.put("containers", [container]);
    template.put("spec", templateSpec);
    spec.put("template", template);

    payload.put("spec", spec);

    System.log("✅ Deployment-manifest '" + name + "' byggt.");
    return payload;
});
