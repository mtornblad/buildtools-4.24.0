/**
 * @param {REST:RESTHost} restHost
 *
 * @return {string}
 */
(function (restHost) {
	var method = "POST"
	var url = "/cloudapi/1.0.0/sessions"

	var myRequest = restHost.createRequest(method, url, null);
	myRequest.setHeader("Authorization", "Basic c2FkbWluQHNkZW1vOkZlcnI0ciFCNG45ZXIzNDUj");
	myRequest.setHeader("accept", "application/json;version=9.0.0");
	myRequest.setHeader("Content-Type", "application/json;version=9.0.0");
	var myResponse = myRequest.execute();
	var access_token = myResponse.getAllHeaders()["x-vmware-vcloud-access-token"];

	return access_token;

});
