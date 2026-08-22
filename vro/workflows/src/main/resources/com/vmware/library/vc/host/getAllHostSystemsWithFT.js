/**
 * Return all the host system configured with Fault Tolerance
 * @return {Array/VC:HostSystem}
 */
(function () {
	var hosts = VcPlugin.getAllHostSystems();
	var hostsWithFT = new Array();
	for(var i in hosts){
		var host = hosts[i];
		if(host.summary.config.faultToleranceEnabled){
			hostsWithFT.push(host);
		}
	}
	return hostsWithFT;
});
