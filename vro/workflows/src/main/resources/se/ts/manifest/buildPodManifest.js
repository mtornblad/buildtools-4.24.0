/**
 * @param {string} podName
 * @param {string} namespaceName
 * @param {string} image
 * @param {string} labels
 *
 * @return {Properties}
 */
(function (podName, namespaceName, image, labels) {
    /**
     * Helper: Bygger ett K8s Pod-manifest (Properties/JSON-blob)
     * Validerar mandatory fält och formaterar för kubectl apply/delete/get.
     * @param {string} podName - (Frivillig) Namnet på podden. Lämna tom för att lista alla via GET.
     * @param {string} namespaceName - (Obligatorisk) Namespacet den ska bo i
     * @param {string} image - (Frivillig) Container-image (t.ex. "nginx:latest" eller "alpine"). Krävs för Apply.
     * @param {Properties} labels - (Frivillig) Etiketter att fästa på metadata
     * @returns {Properties} - Det färdiga manifestet
     */

    // 1. Validera grundkrav
    if (!namespaceName) {
        throw "Saknar obligatoriska parametrar: 'namespaceName' krävs.";
    }

    var payload = new Properties();
    payload.put("apiVersion", "v1");
    payload.put("kind", "Pod");

    var metadata = new Properties();
    metadata.put("namespace", namespaceName);

    // Om namn finns lägger vi till det (Krävs för Apply/Delete, valfritt för Get)
    if (podName) {
        metadata.put("name", podName);
    }

    // 2. Hantera Labels (om de finns)
    if (typeof labels !== "undefined" && labels && labels.keys.length > 0) {
        var labelsObj = new Properties();
        for (var i = 0; i < labels.keys.length; i++) {
            var key = labels.keys[i];
            labelsObj.put(key, String(labels.get(key)));
        }
        metadata.put("labels", labelsObj);
    }

    payload.put("metadata", metadata);

    // 3. Bygg Specen (Krävs enbart vid POST/PUT)
    if (image) {
        var spec = new Properties();
        
        var container = new Properties();
        container.put("name", podName ? podName + "-container" : "test-container");
        container.put("image", image);
        
        // Kubernetes kräver att containers är en array
        var containersArray = [];
        containersArray.push(container);
        
        spec.put("containers", containersArray);
        
        // Vi sätter restartPolicy till Never för test-pods. Då startar den inte om oändligt ifall den stannar.
        spec.put("restartPolicy", "Never");
        
        payload.put("spec", spec);
    } else if (podName) {
        System.warn("⚠️ Ingen 'image' bifogades. Manifestet saknar spec och kan endast användas för Delete/Get, inte Apply.");
    } else {
        System.log("ℹ️ Varken podName eller image angivet. Manifestet är nu anpassat för att lista resurser (GET ALL).");
    }

    System.log("✅ Manifest för Pod byggt framgångsrikt.");

    return payload;
});
