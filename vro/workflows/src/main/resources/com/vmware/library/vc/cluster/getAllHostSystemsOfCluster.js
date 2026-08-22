/**
 * Return all the host system in a cluster
 * @param {VC:ClusterComputeResource} cluster
 *
 * @return {Array/VC:HostSystem}
 */
(function (cluster) {
	if(!cluster){
		throw "UndefinedParameter: cluster mandatory input is not defined.";
	}
	return cluster.host;
});
