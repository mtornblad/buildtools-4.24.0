/**
 * @param {PowerShell:PowerShellHost} host
 *
 * @return {string}
 */
(function (host) {
	var oSession = host.openSession();
	return oSession.getSessionId();
});
