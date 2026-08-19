/**
 * Get the names of a cluster or hosts' management networks
 * 
 * @param {Any} vimObject - The cluster or host, whose management networks to find
 *
 * @return {Array/string}
 */
(function (vimObject) {
	if (!vimObject) {
	    return [];
	}
	var host = null;

	if (vimObject instanceof VcHostSystem) {
		host = vimObject;
	} else if (vimObject instanceof VcClusterComputeResource) {
		var hosts = vimObject.host;
		if (hosts.length < 1) {
			return [];
		}
		host = hosts[0];
	} else {
		throw "invalid parameter type";
	}

	var networks = [];

	portgroupLoop:
	for (var pg in host.config.network.portgroup) {
		var portgroup = host.config.network.portgroup[pg];
		for (var p in portgroup.port) {
			var port = portgroup.port[p];
			if (port.type == "host") {
				networks.push(portgroup.spec.name);
				continue portgroupLoop;
			}
		}
	}

	return networks;
});
