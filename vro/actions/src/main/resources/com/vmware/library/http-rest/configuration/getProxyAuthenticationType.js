/**
 * Retrieves the Proxy's authentication type for a specified REST Host.
 * Used in REST plug-in workflow presentations.
 * @param {REST:RESTHost} restHost - REST host which authentication type should return
 *
 * @return {string}
 */
(function (restHost) {
	return restHost == null ? "NONE" : restHost.proxyAuthentication.type;
});
