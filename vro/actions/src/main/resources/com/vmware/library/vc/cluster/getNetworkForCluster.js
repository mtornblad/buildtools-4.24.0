/**
 * Actions for presentations
 * Return a list of network for a cluster, computeResource or host
 * @param {VC:HostSystem} host
 * @param {VC:ResourcePool} pool
 *
 * @return {Array/VC:Network}
 */
(function (host, pool) {
	if (pool != null) {
		var cluster = pool.parent;
		while ( ! (cluster instanceof VcClusterComputeResource) && ! (cluster instanceof VcComputeResource)) {
			cluster = cluster.parent;
		}
		return cluster.network;
	}
	else if (host != null)
		return host.network;
	else
		return new Array();
});
