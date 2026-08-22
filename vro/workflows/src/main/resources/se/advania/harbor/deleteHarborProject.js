/**
 * Raderar ett projekt i Harbor via dess REST API (v2.0).
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO
 * @param {string} projectName - Namnet på projektet som ska raderas
 * @param {string} csrfToken - (Frivillig) CSRF-token från getHarborCsrfToken.
 *
 * @return {boolean}
 */
(function (harborHost, projectName, csrfToken) {
	var url = "/api/v2.0/projects/" + projectName;

	var request = harborHost.createRequest("DELETE", url, null);
	if (csrfToken) request.setHeader("X-Harbor-CSRF-Token", csrfToken);

	System.log("Initierar radering av Harbor-projekt: " + projectName);
	var response = request.execute();

	if (response.statusCode === 200 || response.statusCode === 202) {
		System.log("Harbor-projektet raderades framgångsrikt!");
		return true;
	} else if (response.statusCode === 404) {
		System.warn("Projektet existerar inte (eller är redan raderat), inget att radera.");
		return true;
	} else if (response.statusCode === 412) {
		System.error("Projektet " + projectName + " innehåller resurser och kan inte raderas.");
		throw "Kan inte radera projektet (412 Precondition Failed). Säkerställ att projektet i Harbor är tomt (inga images/charts) innan det raderas.";
	} else {
		System.error("Misslyckades att radera projekt [" + response.statusCode + "]: " + response.contentAsString);
		throw "Misslyckades att radera projekt [" + response.statusCode + "]: " + response.contentAsString;
	}
});
