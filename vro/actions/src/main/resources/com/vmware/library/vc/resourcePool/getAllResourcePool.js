/**
 * Return all the Resource Pools on all plugins
 * @return {Array/VC:ResourcePool}
 */
(function () {
	var vimHosts = VcPlugin.vimHosts;
	var pools = new Array();

	for (var i in vimHosts) {
		var computeResource = new Array();
		computeResource = computeResource.concat(System.getModule("com.vmware.library.vc.cluster").getAllClusterComputeResourceForVimHost(vimHosts[i]));
		computeResource = computeResource.concat(System.getModule("com.vmware.library.vc.cluster").getAllComputeResourceForVimHost(vimHosts[i]));
		
		for (var j in computeResource) {
			getAllRP(computeResource[j].resourcePool);
		}
	}

	return pools;

	function getAllRP(rp) {
		pools.push(rp);
		for (var k in rp.resourcePool) {
			getAllRP(rp.resourcePool[k]);
		}
	}
});
