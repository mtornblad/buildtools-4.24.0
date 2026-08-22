/**
 * @param {VC:HostSystem} host
 *
 * @return {Array/string}
 */
(function (host) {
	var result = new Array();
	if ( host != null ) {
		for each (pg in host.configManager.networkSystem.networkInfo.portgroup) {
			result.push(pg.spec.name);
		}
	} 
	return result;
});
