/**
 * Retrieves authentication type for specified REST host. 
 * Used in REST plug-in workflow presentations.
 * @param {REST:RESTHost} restHost - REST host which authentication type should return
 *
 * @return {string}
 */
(function (restHost) {
	return restHost == null ? "NONE" : restHost.authentication.type;
});
