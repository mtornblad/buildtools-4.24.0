/**
 * Update REST host
 * @param {string} newName - New name for the REST host
 * @param {string} newUrl - New URL for the REST host
 * @param {REST:RESTHost} restHost - The REST host to update
 * @param {string} newAuthenticationType - New authentication type for the REST host
 * @param {Array/string} newAuthenticationParams - New authentication paramters for the REST host
 * @param {string} proxyHost - Proxy host
 * @param {number} proxyPort - Proxy port
 *
 * @return {REST:RESTHost}
 */
(function (newName, newUrl, restHost, newAuthenticationType, newAuthenticationParams, proxyHost, proxyPort) {
	var newHost = restHost.clone();

	if (newName == null) {
		newName = restHost.name;
	}
	if (newUrl == null) {
		newUrl = restHost.url;
	}
	if (newAuthenticationType == null) {
		newAuthenticationType = restHost.authentication.type;
	}
	if (newAuthenticationParams == null) {
		newAuthenticationParams = restHost.authentication.rawAuthProperties;
	} 
	if (proxyHost == null) {
	    proxyHost = restHost.proxyHost;
	}
	if (proxyPort > 0) {
		proxyPort = restHost.proxyPort;
	}
	newHost.name = newName;
	newHost.url = newUrl;
	newHost.proxyHost = proxyHost;
	newHost.proxyPort = proxyPort;

	var authenticationObject = RESTAuthenticationManager.createAuthentication(newAuthenticationType, newAuthenticationParams);
	System.log("REST host authentication: " + authenticationObject);
	newHost.authentication = authenticationObject;

	newHost = RESTHost.updateHost(restHost.name, newHost);
	System.log("REST host updated: " + newHost);
	return newHost;
});
