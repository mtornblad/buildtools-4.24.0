/**
 * Return true, if Storage DRS is enabled for the specified. Return false, if Storage DRS is not enabled.
 * @param {VC:ClusterComputeResource} cluster - Cluster whose configuration to check.
 *
 * @return {boolean}
 */
(function (cluster) {
	return cluster.configurationEx.vsanConfigInfo.enabled;
});
