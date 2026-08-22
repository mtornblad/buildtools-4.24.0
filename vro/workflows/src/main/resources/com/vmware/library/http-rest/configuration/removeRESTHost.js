/**
 * Remove REST host
 * @param {string} name - The name of the host to remove
 *
 * @return {REST:RESTHost}
 */
(function (name) {
	var host = RESTHostManager.removeHost(name);
	System.log("REST host removed: " + host);
	return host;
});
