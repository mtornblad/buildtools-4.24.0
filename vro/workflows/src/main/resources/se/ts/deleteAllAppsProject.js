/**
 * @param {VCFA:Host} vcfaHost
 * @param {string} projectId
 *
 * @return {Properties}
 */
(function (vcfaHost, projectId) {
	var method = "DELETE"
	var url = "/project-service/api/projects/" + projectId
	var content = null;

	var myRestClient = vcfaHost.createRestClient();;
	var myRequest = myRestClient.createRequest(method, url, content);
	var myResponse = myRestClient.delete(myRequest);
	System.log(myResponse.statusMessage);
	System.log(myResponse.contentAsString);
});
