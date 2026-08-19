/**
 * Returns true if it provided remote server is using SSO, and false otherwise.
 * @param {VCO:RemoteServer} server
 *
 * @return {boolean}
 */
(function (server) {
	return server.getSsoEnabled()
});
