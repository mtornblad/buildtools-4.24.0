/**
 * Uppdaterar metadata (t.ex. public/privat) för ett Harbor-projekt.
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO.
 * @param {string} projectName - Namnet på projektet.
 * @param {boolean} isPublic - Sätt till true för att göra projektet publikt, eller false för privat.
 * @param {string} csrfToken - (Frivillig) CSRF-token från getHarborCsrfToken.
 *
 * @return {boolean}
 */
(function (harborHost, projectName, isPublic, csrfToken) {
    if (!harborHost || !projectName || isPublic === null || isPublic === undefined) {
        throw "Saknar obligatoriska parametrar (isPublic måste anges expliciet).";
    }

    var url = "/api/v2.0/projects/" + encodeURIComponent(projectName);
    var payload = {
        "metadata": { "public": isPublic ? "true" : "false" }
    };

    var request = harborHost.createRequest("PUT", url, JSON.stringify(payload));
    request.contentType = "application/json";
    if (csrfToken) request.setHeader("X-Harbor-CSRF-Token", csrfToken);

    System.log("Uppdaterar Harbor-projekt '" + projectName + "' (Public: " + isPublic + ")");
    var response = request.execute();

    if (response.statusCode === 200) return true;
    throw "Misslyckades att uppdatera projekt [" + response.statusCode + "]: " + response.contentAsString;
});
