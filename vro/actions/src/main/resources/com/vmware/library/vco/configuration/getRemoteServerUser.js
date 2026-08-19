/**
 * @param {VCO:RemoteServer} server
 *
 * @return {string}
 */
(function (server) {
	return server == null ? "" : server.getConnection().getConfiguration().user;
});
