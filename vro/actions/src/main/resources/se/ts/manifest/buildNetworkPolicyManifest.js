/**
 * @param {string} name
 * @param {string} namespace
 * @param {string} podSelectorApp
 * @param {Array/string} ingressFromAppLabels
 *
 * @return {Properties}
 */
(function (name, namespace, podSelectorApp, ingressFromAppLabels) {
    /**
     * Helper: Bygger ett K8s NetworkPolicy-manifest (networking.k8s.io/v1)
     * Skapar en "Deny All" eller specifika tillåtande regler för mikrosegmentering.
     * @param {string} name - Namnet på policyn
     * @param {string} namespace - Namespacet
     * @param {string} podSelectorApp - App-labeln som policyn ska gälla för
     * @param {Array} ingressFromAppLabels - Lista med app-labels som får ansluta (t.ex. ["frontend"])
     * @returns {Properties}
     */

    if (!name || !namespace || !podSelectorApp) {
        throw "Saknar obligatoriska parametrar för NetworkPolicy.";
    }

    var payload = new Properties();
    payload.put("apiVersion", "networking.k8s.io/v1");
    payload.put("kind", "NetworkPolicy");

    var metadata = new Properties();
    metadata.put("name", name);
    metadata.put("namespace", namespace);
    payload.put("metadata", metadata);

    var spec = new Properties();
    var podSelector = new Properties();
    var matchLabels = new Properties();
    matchLabels.put("app", podSelectorApp);
    podSelector.put("matchLabels", matchLabels);
    spec.put("podSelector", podSelector);

    spec.put("policyTypes", ["Ingress"]);

    // Ingress regler
    var ingressRules = [];
    if (ingressFromAppLabels && ingressFromAppLabels.length > 0) {
        var rule = new Properties();
        var fromArray = [];
        
        for (var i = 0; i < ingressFromAppLabels.length; i++) {
            var fromPeer = new Properties();
            var podSel = new Properties();
            var mL = new Properties();
            mL.put("app", ingressFromAppLabels[i]);
            podSel.put("matchLabels", mL);
            fromPeer.put("podSelector", podSel);
            fromArray.push(fromPeer);
        }
        
        rule.put("from", fromArray);
        ingressRules.push(rule);
    }

    spec.put("ingress", ingressRules);
    payload.put("spec", spec);

    System.log("✅ NetworkPolicy-manifest '" + name + "' byggt för pods med app=" + podSelectorApp);

    return payload;
});
