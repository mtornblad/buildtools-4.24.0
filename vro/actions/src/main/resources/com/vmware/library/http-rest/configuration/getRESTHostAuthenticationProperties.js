/**
 * Retrieves the REST host authentication properties.
 * @param {REST:RESTHost} restHost - REST host which properties to return
 *
 * @return {Array/string}
 */
(function (restHost) {
	return restHost != null ? restHost.authentication.rawAuthProperties : [];
});
