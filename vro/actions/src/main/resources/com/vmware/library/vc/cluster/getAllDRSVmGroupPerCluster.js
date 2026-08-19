/**
 * Returns the specific virutal machine DRS group for a given cluster and group name.
 * @param {VC:ClusterComputeResource} cluster - Cluster computer resource
 *
 * @return {Array/string}
 */
(function (cluster) {
	//Liste Virtual Machine Groups in a given cluster
	var groupArray = new Array ();
	System.log("Searching for a Cluster VM group by name ");
	for (i in cluster.configurationEx.group) {	
		if (cluster.configurationEx.group[i] instanceof VcClusterVmGroup){
		groupArray.push(cluster.configurationEx.group[i].name);
		}	
	}
	return groupArray;

});
