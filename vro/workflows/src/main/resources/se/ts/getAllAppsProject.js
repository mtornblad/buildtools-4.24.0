/**
 * @param {VCFA:Host} vcfaHost
 * @param {string} projectId
 *
 * @return {Properties}
 */
(function (vcfaHost, projectId) {
	var method = "GET"
	// var url = "/project-service/api/projects/eba84a6c-5c4a-4dca-8cd7-1a63ca1456d6?apiVersion=2019-01-15"
	var url = "/project-service/api/projects/" + projectId
	var content = null;

	var myRestClient = vcfaHost.createRestClient();;
	var myRequest = myRestClient.createRequest(method, url, content);
	var myResponse = myRestClient.get(myRequest);
	return JSON.parse(myResponse.contentAsString);
});
