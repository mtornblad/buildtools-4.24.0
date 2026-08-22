/**
 * Hämtar ett projekt i Harbor via dess REST API (v2.0).
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO
 * @param {number} robotId - Namnet på projektet som ska hämtas
 *
 * @return {CompositeType(id:number,name:string):HarborRobot}
 */
(function (harborHost, robotId) {
	var url = "/api/v2.0/robots/" + robotId;
	var request = harborHost.createRequest("GET", url, null);

	System.log("Hämtar information om Harbor-robot: " + robotId);
	var response = request.execute();

	if (response.statusCode === 404) {
	    System.warn(`Harbor robot ${robotId} was not found`);
		return null;
	}

	if (response.statusCode !== 200) {
		System.error("Misslyckades att hämta projekt [" + response.statusCode + "]: " + response.contentAsString);
		throw "Misslyckades att hämta projekt [" + response.statusCode + "]: " + response.contentAsString;
	}

	System.log(`Hittade Harbor robot ${robotId}`);
	var result = JSON.parse(response.contentAsString);

	var robot = {
	    id: result.id,
	    name: result.name,
	};

	return robot;
});
