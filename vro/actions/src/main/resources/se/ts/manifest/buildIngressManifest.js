/**
 * @param {string} name
 * @param {string} namespace
 * @param {string} host
 * @param {string} serviceName
 * @param {number} servicePort
 * @param {string} ingressClassName
 * @param {Properties} annotations
 *
 * @return {Properties}
 */
(function (name, namespace, host, serviceName, servicePort, ingressClassName, annotations) {
    /**
     * Helper: Bygger ett K8s Ingress-manifest (networking.k8s.io/v1)
     * Används för att exponera tjänster via HTTP/HTTPS med host-regler.
     * @param {string} name - Namnet på Ingress-resursen
     * @param {string} namespace - Namespacet
     * @param {string} host - FQDN för Ingressen (t.ex. "myapp.example.com")
     * @param {string} serviceName - Namnet på den Service som ska nås
     * @param {number} servicePort - Porten på den Service som ska nås
     * @param {string} ingressClassName - (Frivillig) t.ex. "nginx" eller "nsx"
     * @param {Properties} annotations - (Frivillig) t.ex. cert-manager eller LB-inställningar
     * @returns {Properties}
     */

    if (!name || !namespace || !host || !serviceName || !servicePort) {
        throw "Saknar obligatoriska parametrar för Ingress.";
    }

    var payload = new Properties();
    payload.put("apiVersion", "networking.k8s.io/v1");
    payload.put("kind", "Ingress");

    // 1. Metadata & Annotations
    var metadata = new Properties();
    metadata.put("name", name);
    metadata.put("namespace", namespace);

    if (annotations && annotations.keys.length > 0) {
        var annObj = new Properties();
        for (var i = 0; i < annotations.keys.length; i++) {
            var aKey = annotations.keys[i];
            annObj.put(aKey, String(annotations.get(aKey)));
        }
        metadata.put("annotations", annObj);
    }
    payload.put("metadata", metadata);

    // 2. Spec
    var spec = new Properties();
    if (ingressClassName) {
        spec.put("ingressClassName", ingressClassName);
    }

    // Rules (Array av objekt)
    var rule = new Properties();
    rule.put("host", host);

    var http = new Properties();
    var pathObj = new Properties();
    pathObj.put("path", "/");
    pathObj.put("pathType", "Prefix");

    var backend = new Properties();
    var service = new Properties();
    service.put("name", serviceName);
    var port = new Properties();
    port.put("number", servicePort);
    service.put("port", port);
    backend.put("service", service);
    pathObj.put("backend", backend);

    http.put("paths", [pathObj]);
    rule.put("http", http);

    spec.put("rules", [rule]);
    payload.put("spec", spec);

    System.log("✅ Ingress-manifest '" + name + "' byggt för värd: " + host);

    return payload;
});
