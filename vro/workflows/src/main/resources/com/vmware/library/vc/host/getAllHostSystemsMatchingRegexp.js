/**
 * Return all the host matching the given regexp
 * @param {string} regexp
 *
 * @return {Array/VC:HostSystem}
 */
(function (regexp) {
	// Get all Hosts for all vCenter connections defined for this plugin
	var allHosts = VcPlugin.getAllHostSystems();
	var hosts = new Array();
	// Check if the Host match the regexp
	for (var i in allHosts) {
		if (allHosts[i].name.match(regexp)) {
			hosts.push(allHosts[i]);
		}
	}	
	return hosts;
});
