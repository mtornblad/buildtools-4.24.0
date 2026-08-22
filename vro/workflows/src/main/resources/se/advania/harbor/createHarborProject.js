/**
 * Skapar ett nytt projekt i Harbor via dess REST API (v2.0).
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO
 * @param {string} projectName - Namnet på projektet som ska skapas
 * @param {boolean} isPublic - (Frivillig) True om projektet ska vara publikt, annars False.
 * @param {string} csrfToken - (Frivillig) CSRF-token från getHarborCsrfToken.
 *
 * @return {boolean}
 */
(function (harborHost, projectName, isPublic, csrfToken) {
	var url = "/api/v2.0/projects";

	var payload = {
		"project_name": projectName,
		"public": isPublic === true // Default blir false om odefinierad
	};

	var request = harborHost.createRequest("POST", url, JSON.stringify(payload));
	request.contentType = "application/json";
	if (csrfToken) request.setHeader("X-Harbor-CSRF-Token", csrfToken);

	System.log("Skapar Harbor-projekt: " + projectName);
	var response = request.execute();

	if (response.statusCode === 201) {
		System.log("Harbor-projektet skapades framgångsrikt!");
		return true;
	} else if (response.statusCode === 409) {
		System.warn("Projektet existerar redan. Ignorerar skapandet.");
		return true;
	} else {
		System.error("Misslyckades att skapa projekt [" + response.statusCode + "]: " + response.contentAsString);
		throw "Misslyckades att skapa projekt [" + response.statusCode + "]: " + response.contentAsString;
	}
});
