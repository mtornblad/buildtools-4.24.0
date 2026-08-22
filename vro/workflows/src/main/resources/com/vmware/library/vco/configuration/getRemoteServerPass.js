/**
 * @param {VCO:RemoteServer} server
 *
 * @return {SecureString}
 */
(function (server) {
	return server == null ? "" : server.getConnection().getConfiguration().password;
});
