/**
 * Return true if the specified cluster is DRS enabled. False if not.
 * @param {VC:ClusterComputeResource} cluster - Cluster to check config
 *
 * @return {boolean}
 */
(function (cluster) {
	return cluster.configuration.drsConfig.enabled;
});
