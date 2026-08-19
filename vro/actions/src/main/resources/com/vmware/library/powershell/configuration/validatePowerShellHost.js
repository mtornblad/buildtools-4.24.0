/**
 * Validates PowerShell Host
 * @param {PowerShell:PowerShellHost} host - The host to validate
 *
 * @return {PowerShell:PowerShellHost}
 */
(function (host) {
	try  {
	 	PowerShellHostManager.validatePowerShellHost(host.getHostConfig());
		System.log( "Connection to PowerShellHost successful" );
		return host
	}
	catch( ex )  {
		throw "Connection to PowerShellHost failed (Reason: " + ex + ")";
	}

	//this statement should be never reached
	return null;
});
