/**
 * @param {string} projectId
 *
 * @return {Properties}
 */
(function (projectId) {
	var myVCFAHost = System.getModule("se.ts.test").getSharedVcfaHost();
	var client = myVCFAHost.createRestClient();

	var method = "GET";
	var apiUrl = "/project-service/api/projects/"+projectId;

	var request = client.createRequest(method, apiUrl); //, JSON.stringify(payload));
	var response = client.execute(request);

	var project = JSON.parse(response.contentAsString);
	System.debug(JSON.stringify(project,null,2));
	return project.properties;
});
