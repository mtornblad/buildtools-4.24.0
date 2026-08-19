/**
 * @param {PowerShell:PowerShellHost} host
 * @param {string} sessionId
 *
 * @return {PowerShell:PowerShellRemotePSObject}
 */
(function (host, sessionId) {
	var result = System.getModule("com.vmware.library.powershell").invokeCommand(host,sessionId) ;
	host.endPipeline(sessionId)

	return result;

});
