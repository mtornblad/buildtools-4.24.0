/**
 * @param {string} kubeconfigYaml
 *
 * @return {Properties}
 */
(function (kubeconfigYaml) {
    /**
     * Extraherar anslutningsuppgifter från en Kubeconfig YAML-sträng.
     * Ersätter behovet av en fullskalig YAML-parser genom snabb Regex-utvinning.
     * Action Runtime: standard 'JavaScript'
     * @param {string} kubeconfigYaml - Kubeconfig i klartext (YAML-format)
     * @returns {Any} - JSON-objekt (Properties) med anslutningsdetaljer
     */

    if (!kubeconfigYaml) {
        System.warn("Ingen YAML skickades in för parsning.");
        return null;
    }

    var result = new Properties();

    // --- Hjälpfunktion för att plocka ut värden ---
    function extractValue(yaml, key) {
        // Letar efter nyckeln, eventuella mellanslag, och fångar allt fram till radbrytningen
        var regex = new RegExp(key + ":\\s*([^\\n]+)");
        var match = yaml.match(regex);
        return match ? match[1].trim() : null;
    }

    try {
        // 1. Hitta API-serverns URL
        result.put("server", extractValue(kubeconfigYaml, "server"));

        // 2. Hitta Base64-kodad CA-certifikatdata
        result.put("certificateAuthorityData", extractValue(kubeconfigYaml, "certificate-authority-data"));

        // 3. Hitta eventuell Token (om det är ett ServiceAccount)
        result.put("token", extractValue(kubeconfigYaml, "token"));

        // 4. Hitta Klient-certifikat (om det är certifikats-auth, som i din dump)
        result.put("clientCertificateData", extractValue(kubeconfigYaml, "client-certificate-data"));
        result.put("clientKeyData", extractValue(kubeconfigYaml, "client-key-data"));

        System.log("✅ Kubeconfig parsad! Hittade server: " + result.get("server"));
        
        // Logga vilka auth-metoder som hittades (utan att dumpa själva hemligheten)
        if (result.get("token")) System.log("   -> Innehåller Bearer Token");
        if (result.get("clientCertificateData")) System.log("   -> Innehåller Client Certificate");
        
        return result;

    } catch (e) {
        throw "❌ Misslyckades att parsa Kubeconfig via Regex: " + e;
    }
});
