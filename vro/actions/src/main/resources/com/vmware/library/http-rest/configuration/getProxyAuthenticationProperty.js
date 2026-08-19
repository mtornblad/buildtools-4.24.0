/**
 * Retrieves the REST host Proxy authentication by specified index.
 * @param {REST:RESTHost} restHost - REST host which authentication property to return
 * @param {number} index - Index of the property within raw authentication properties array
 * @param {string} newAuthentication
 * @param {boolean} visible
 *
 * @return {string}
 */
(function (restHost, index, newAuthentication, visible) {
	var shouldEstimate = visible && newAuthentication != null && restHost != null && newAuthentication == restHost.proxyAuthentication.type;
	return shouldEstimate ? restHost.proxyAuthentication.getRawAuthProperty(index) : "";
});
