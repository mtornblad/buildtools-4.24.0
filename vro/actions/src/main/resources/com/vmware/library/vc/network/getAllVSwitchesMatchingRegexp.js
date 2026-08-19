/**
 * Return all the virtual switch matching the given regexp
 * @param {string} regexp
 *
 * @return {Array/Any}
 */
(function (regexp) {
	var hosts = VcPlugin.getAllHostSystems();
	var vswitches = new Array();
	for(var i in hosts){
		var host = hosts[i];
		vswitches = vswitches.concat(host.config.network.vswitch);
	}

	var switchesMatchRegexp = new Array();
	for (var j in vswitches) {
		if (vswitches[j].name.match(regexp)) {
			switchesMatchRegexp.push(vswitches[j]);
		}
	}	
	return switchesMatchRegexp;
});
