/**
 * @param {VC:HostSystem} host
 *
 * @return {Array/string}
 */
(function (host) {
	var vSwitches = new Array();
	if ( host != null ) {
		var temp = VcPlugin.toManagedObject(host, host.configManager.networkSystem).networkInfo.vswitch;
		if ( temp != null ) {
			for(var i in temp) {
				vSwitches.push(temp[i].name);
			}
		}
	}
	return vSwitches;
});
