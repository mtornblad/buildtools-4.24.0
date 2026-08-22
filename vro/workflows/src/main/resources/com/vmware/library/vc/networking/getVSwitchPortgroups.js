/**
 * @param {VC:HostSystem} host - Host
 * @param {string} vSwitchName - vSwitch name
 *
 * @return {Array/string}
 */
(function (host, vSwitchName) {
	var result = new Array();
	if ( host != null ) {
		for each (portgroup in host.configManager.networkSystem.networkInfo.portgroup) {
			if ( portgroup.spec.vswitchName == vSwitchName ) {
				result.push(portgroup.spec.name);
			}
		}
	} 
	return result;
});
