/**
 * Add new REST host
 * @param {string} name - The name of the new REST host
 * @param {string} url - The URL of the new REST host
 * @param {string} authenticationType - Authentication type for the new host
 * @param {Array/string} authenticationParams - Authentication properties for the new host
 * @param {string} proxyHost - Proxy host
 * @param {number} proxyPort - Proxy port
 *
 * @return {REST:RESTHost}
 */
(function (name, url, authenticationType, authenticationParams, proxyHost, proxyPort) {
	var host = new RESTHost(name);
	host.uri = url;
	host.proxyHost = proxyHost;
	host.proxyPort = proxyPort;
	var authenticationObject = RESTAuthenticationManager.createAuthentication(authenticationType, authenticationParams);
	System.log("REST host authentication: " + authenticationObject);
	host.authentication = authenticationObject;

	host = RESTHostManager.addHost(host);
	System.log("REST host added: " + host);
	return host;
});
