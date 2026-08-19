/**
 * Converts VC:<Object> to PowerShellRemotePSObject
 * i.e. If VC:VirtualMachine is passed as argument the output will be instance of PowerShellRemotePSObject that represents this VM.
 * Internally this finds PowerShellRemotePSObject by running appropriate PowerCli "Get-<Type> -Id <id of object> -Server <url of the VI server>" cmdlet.
 * @param {PowerShell:PowerShellHost} host - The host from which to get the PowerCLI objects
 * @param {string} psSession - Unique identifier of the remote PowerShell session to use.
 * @param {ResourceElement} converterDefinitionsCSV - Where to look for converter
 * @param {Any} obj - The object for which to search for converter object
 *
 * @return {Array/PowerShell:PowerShellRemotePSObject}
 */
(function (host, psSession, converterDefinitionsCSV, obj) {
	var definitions =  System.getModule("com.vmware.library.powershell.converter").getConverterDefinitions(converterDefinitionsCSV);
	var converter = System.getModule("com.vmware.library.powershell.converter").getConverter(definitions, obj);

	//Find PowerShellRemotePSObject by running appropriate PowerCli Get-<Type> cmdlet
	var powerCliGetters = converter.convert();
	var result = new Array();
	for each(powerCliGetter in powerCliGetters){
		System.debug("powerCliGetter->" + powerCliGetter);
		result.push(System.getModule("com.vmware.library.powershell").invokeScript(host, powerCliGetter, psSession));
	}
	return result;
});
