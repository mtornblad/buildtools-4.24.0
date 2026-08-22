/**
 * Synchronously runs the commands in the provided session.
 * @param {PowerShell:PowerShellHost} host
 * @param {string} sessionId
 *
 * @return {PowerShell:PowerShellRemotePSObject}
 */
(function (host, sessionId) {
	if(sessionId == null){
		throw "PowerShellInvocationError: Invalid session."
	}

	var oSession = host.getSession(sessionId)
	if (oSession == null )
	{
		throw "PowerShellInvocationError: Invalid session."
	}

	System.debug("Invoke command in session " + sessionId);
	var result  = oSession.invokePipeline();

	if (result.invocationState  == 'Failed'){
		throw "PowerShellInvocationError: Errors found while executing script \n"  + result.getErrors();
	}

	System.log ( result.getHostOutput() );

	return result.getResults();
});
