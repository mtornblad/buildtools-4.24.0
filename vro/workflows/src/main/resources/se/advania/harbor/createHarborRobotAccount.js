/**
 * Skapar ett robotkonto (projekt-nivå) i Harbor via API v2.0.
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO
 * @param {string} projectName - Namnet på projektet
 * @param {string} robotName - Namnet på robotkontot (Harbor lägger till 'robot$' som prefix i systemet)
 * @param {number} durationDays - Giltighetstid i dagar. Ange -1 för att robotkontot aldrig ska löpa ut.
 * @param {string} csrfToken - (Frivillig) CSRF-token från getHarborCsrfToken.
 *
 * @return {Properties}
 */
(function (harborHost, projectName, robotName, durationDays, csrfToken) {
	var url = "/api/v2.0/robots";

	// Hantera defaultvärde för dagar (standard -1 vilket innebär för evigt)
	var days = (durationDays !== null && durationDays !== undefined) ? durationDays : -1;

	var payload = {
		"name": robotName,
		"level": "project",
		"duration": days,
		"disable": false,
		"description": "Skapat via vRO Automation",
		"permissions": [
			{
				"kind": "project",
				"namespace": projectName,
				"access": [
	                { "resource": "repository", "action": "push" },
	                { "resource": "repository", "action": "pull" },
	                { "resource": "repository", "action": "list" },
	                { "resource": "repository", "action": "read" },
	                { "resource": "repository", "action": "update" },
	                { "resource": "artifact","action": "read" },
	                { "resource": "artifact","action": "create" },
	                { "resource": "tag", "action": "create" },
	                { "resource": "tag", "action": "list" }
				]
			}
		]
	};

	var request = harborHost.createRequest("POST", url, JSON.stringify(payload));
	request.contentType = "application/json";
	if (csrfToken) request.setHeader("X-Harbor-CSRF-Token", csrfToken);

	System.log("Skapar robotkonto '" + robotName + "' i projekt: " + projectName);
	var response = request.execute();

	if (response.statusCode === 201 || response.statusCode === 200) {
		System.log("Robotkontot skapades framgångsrikt.");
		return JSON.parse(response.contentAsString); // Innehåller .name och .secret
	} else if (response.statusCode === 409) {
		System.warn("Robotkonto med namnet '" + robotName + "' existerar redan.");
		throw "Misslyckades: Ett robotkonto med namnet '" + robotName + "' existerar redan.";
	} else {
		System.error("Misslyckades att skapa robotkonto [" + response.statusCode + "]: " + response.contentAsString);
		throw "Misslyckades att skapa robotkonto [" + response.statusCode + "]: " + response.contentAsString;
	}
});
