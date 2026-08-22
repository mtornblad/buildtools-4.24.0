/**
 * Returns an array of strings containing the name of each of the vmnic# for the specified HostSystem.
 * @param {VC:HostSystem} hostSystem
 *
 * @return {Array/string}
 */
(function (hostSystem) {
	var vmnicNames = new Array();
	if (hostSystem != null) {
		var pnics = hostSystem.configManager.networkSystem.networkConfig.pnic;
		//System.log("Checking pnics from networkConfig: ");
		for each (pnic in pnics){
			System.log("Device: "+pnic.device);
			vmnicNames.push(pnic.device);
		}
	}
	return vmnicNames;
});
