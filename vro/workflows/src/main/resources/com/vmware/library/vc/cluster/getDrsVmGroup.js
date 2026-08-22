/**
 * Returns the specific virutal machine DRS group for a given cluster and group name.
 * @param {VC:ClusterComputeResource} cluster - Cluster compute resource
 * @param {string} group_name - DRS Virutal machine group name
 *
 * @return {Any}
 */
(function (cluster, group_name) {
	// Searching for a Cluster VM group by name 
	System.log("Searching for a Cluster VM group by name ");
	for (i in cluster.configurationEx.group) {
		if (cluster.configurationEx.group[i].name == group_name) {
		if (cluster.configurationEx.group[i] instanceof VcClusterVmGroup){
		System.log ("A group with the same name " + group_name +  " found: " +  cluster.configurationEx.group[i]);
		return cluster.configurationEx.group[i];
		}	
		}
	}
	System.log ("There is no group with such a name");
	return null;

});
