/**
 * @param {REST:RESTHost} restHost
 * @param {string} apiKey
 *
 * @return {string}
 */
(function (restHost, apiKey) {
	var method = "POST"
	var url = "/oauth/tenant/sdemo/token"
	var content = "grant_type=refresh_token&refresh_token=" + encodeURIComponent(apiKey);
	var myRequest = restHost.createRequest(method, url, content);
	myRequest.setHeader("Accept", "application/*")
	myRequest.setHeader("Content-Type", "application/x-www-form-urlencoded")
	var myResponse = myRequest.execute();
	access_token = JSON.parse(myResponse.contentAsString).access_token;

});
