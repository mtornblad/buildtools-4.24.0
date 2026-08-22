/**
 * Return true if the specified cluster is HA enabled. False if not.
 * @param {VC:ClusterComputeResource} cluster - Cluster to check config
 *
 * @return {boolean}
 */
(function (cluster) {
	return cluster.configurationEx.dasConfig.enabled;
});
