/**
 * @param {string} secretName - (Frivillig) Namnet på secreten. Lämna tom för att lista alla via GET.
 * @param {string} namespaceName - (Obligatorisk) Namespacet den ska bo i
 * @param {Properties} stringData - (Frivillig) Nyckel-värde par med hemligheter i klartext
 * @param {Properties} data - (Frivillig) Nyckel-värde par med redan base64-kodade hemligheter
 * @param {string} secretType - (Frivillig) Typ, t.ex. "Opaque" (standard) eller "kubernetes.io/tls"
 * @param {Properties} labels - (Frivillig) Etiketter att fästa på metadata
 *
 * @return {Properties}
 */
(function (secretName, namespaceName, stringData, data, secretType, labels) {
    /**
     * Helper: Bygger ett K8s Secret-manifest (Properties/JSON-blob)
     * Validerar mandatory fält och formaterar för kubectl apply/delete/get.
     * @param {string} secretName - (Frivillig) Namnet på secreten. Lämna tom för att lista alla via GET.
     * @param {string} namespaceName - (Obligatorisk) Namespacet den ska bo i
     * @param {Properties} stringData - (Frivillig) Nyckel-värde par med hemligheter i klartext
     * @param {Properties} data - (Frivillig) Nyckel-värde par med redan base64-kodade hemligheter
     * @param {string} secretType - (Frivillig) Typ, t.ex. "Opaque" (standard) eller "kubernetes.io/tls"
     * @param {Properties} labels - (Frivillig) Etiketter att fästa på metadata
     * @returns {Properties} - Det färdiga manifestet
     */

    // 1. Validera obligatoriska grundfält
    if (!namespaceName) {
        throw "Saknar obligatoriska parametrar: 'namespaceName' krävs.";
    }

    var payload = new Properties();
    payload.put("apiVersion", "v1");
    payload.put("kind", "Secret");

    var metadata = new Properties();
    metadata.put("namespace", namespaceName);

    // Om namn finns lägger vi till det (Krävs för Apply/Delete, valfritt för Get)
    if (secretName) {
        metadata.put("name", secretName);
    }

    // 2. Hantera Labels (om de finns)
    if (labels && labels.keys.length > 0) {
        var labelsObj = new Properties();
        for (var i = 0; i < labels.keys.length; i++) {
            var key = labels.keys[i];
            labelsObj.put(key, String(labels.get(key)));
        }
        metadata.put("labels", labelsObj);
    }

    payload.put("metadata", metadata);

    // 3. Hantera Secret Type
    payload.put("type", secretType ? secretType : "Opaque");

    var hasData = false;

    // 4. Hantera stringData (Klartext - K8s base64-kodar detta automatiskt)
    if (stringData && stringData.keys.length > 0) {
        var strDataObj = new Properties();
        for (var j = 0; j < stringData.keys.length; j++) {
            var sKey = stringData.keys[j];
            strDataObj.put(sKey, String(stringData.get(sKey))); 
        }
        payload.put("stringData", strDataObj);
        hasData = true;
    }

    // 5. Hantera data (Redan Base64-kodat, t.ex. för binära filer/certifikat)
    if (typeof data !== "undefined" && data && data.keys.length > 0) {
        var dataObj = new Properties();
        for (var k = 0; k < data.keys.length; k++) {
            var dKey = data.keys[k];
            dataObj.put(dKey, String(data.get(dKey))); 
        }
        payload.put("data", dataObj);
        hasData = true;
    }

    if (!secretName) {
        System.log("ℹ️ Inget secretName angivet. Manifestet är nu anpassat för att lista resurser (GET).");
    } else if (!hasData) {
        System.warn("⚠️ Varken 'stringData' eller 'data' bifogades. Manifestet kan endast användas för Delete/Get, inte Apply.");
    }

    System.log("✅ Manifest för Secret byggt framgångsrikt.");

    return payload;
});
