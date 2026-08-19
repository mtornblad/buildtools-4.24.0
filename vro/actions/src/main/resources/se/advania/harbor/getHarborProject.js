/**
 * Hämtar ett projekt i Harbor via dess REST API (v2.0).
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO
 * @param {string} projectName - Namnet på projektet som ska hämtas
 *
 * @return {Properties}
 */
(function (harborHost, projectName) {
	var url = "/api/v2.0/projects/" + projectName;

	var request = harborHost.createRequest("GET", url, null);

	System.log("Hämtar information om Harbor-projekt: " + projectName);
	var response = request.execute();

	if (response.statusCode === 200) {
		return JSON.parse(response.contentAsString);
	} else if (response.statusCode === 404) {
		System.warn("Projektet " + projectName + " existerar inte.");
		return null;
	} else {
		System.error("Misslyckades att hämta projekt [" + response.statusCode + "]: " + response.contentAsString);
		throw "Misslyckades att hämta projekt [" + response.statusCode + "]: " + response.contentAsString;
	}
});
