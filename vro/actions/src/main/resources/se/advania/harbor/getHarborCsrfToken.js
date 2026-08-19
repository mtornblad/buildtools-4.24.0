/**
 * Hämtar CSRF-token från Harbor via Systeminfo API. Används för PUT/POST/DELETE-anrop.
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO.
 *
 * @return {string}
 */
(function (harborHost) {
    if (!harborHost) {
        System.error("getHarborCsrfToken: Saknar obligatorisk parameter: harborHost.");
        throw "Saknar obligatorisk parameter: harborHost.";
    }

    System.log("Hämtar CSRF-token från Harbor (/api/v2.0/systeminfo)...");
    var csrfToken = null;
    var request = harborHost.createRequest("GET", "/api/v2.0/systeminfo", null);
    var response = request.execute();

    if (response.statusCode === 200) {
        var headers = response.getAllHeaders();
        if (headers) {
            var keys = headers.keys;
            for (var i = 0; i < keys.length; i++) {
                if (keys[i].toLowerCase() === "x-harbor-csrf-token") {
                    csrfToken = headers.get(keys[i]);
                    System.log("CSRF-token hämtades framgångsrikt.");
                    break;
                }
            }
        }
        
        if (!csrfToken) {
            System.warn("Systeminfo hämtades (HTTP 200), men inget 'x-harbor-csrf-token' hittades i headers.");
        }
    } else {
        System.error("Misslyckades att hämta CSRF-token [" + response.statusCode + "]: " + response.contentAsString);
    }
    return csrfToken;
});
