/**
 * Removes a PowerShell Host object from the plug-in's repository.
 * @param {PowerShell:PowerShellHost} host - The host to remove
 *
 * @return {void}
 */
(function (host) {
	try  {
		PowerShellHostManager.remove(host.id);
		System.log("PowerShellHost object removed: " + host.name);
	} catch (e)	{
		throw "PowerShellError: Unable to remove host. " + e.message;
	} 



});
