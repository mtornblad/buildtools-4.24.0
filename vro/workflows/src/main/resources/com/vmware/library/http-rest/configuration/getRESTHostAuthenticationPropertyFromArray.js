/**
 * Retrieves the REST host authentication property
 * @param {REST:RESTHost} restHost - REST host which authentication property to return
 * @param {number} index - Index of the property within raw authentication properties array
 *
 * @return {string}
 */
(function (restHost, index) {
	return restHost == null ? "" : restHost.authentication.rawAuthProperties[index];
});
