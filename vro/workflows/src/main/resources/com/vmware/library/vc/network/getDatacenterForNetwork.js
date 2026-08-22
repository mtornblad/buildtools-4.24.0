/**
 * Return datacenter of a network
 * @param {VC:Network} network
 *
 * @return {VC:Datacenter}
 */
(function (network) {
	var hosts = network.host;
	for(var i in hosts){
		var parent = hosts[i].parent;
		while(!(parent instanceof VcDatacenter)){
			parent = parent.parent;
		}
		return parent;
	}
});
