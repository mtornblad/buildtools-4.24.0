/**
 * Returns proper location item base on location type and location objects.
 * @param {string} locationType - Type of the location
 * @param {VC:HostFolder} hostFolder - Host folder in terms of vCenter Server
 * @param {VC:Datacenter} datacenter - Datacenter in terms of vCenter Server
 * @param {VC:ClusterComputeResource} clusterFolder - Cluster folder in terms of vCenter Server
 *
 * @return {AutoDeploy:AutoDeployItem}
 */
(function (locationType, hostFolder, datacenter, clusterFolder) {
	if (locationType != null && locationType != "") {
		if (locationType.toLowerCase() == "datacenter") {
			if (datacenter != null) {
				return new AutoDeployItem(datacenter._getRef().type, datacenter._getRef().value);
			}
		} else if (locationType.toLowerCase() == "host folder") {
			if (hostFolder != null) {
				return new AutoDeployItem(hostFolder._getRef().type, hostFolder._getRef().value);
			}
		} else if (locationType.toLowerCase() == "cluster") {
			if (clusterFolder != null) {
				return new AutoDeployItem(clusterFolder._getRef().type, clusterFolder._getRef().value);
			}
		} else {
			throw "Invalid location type provided: " + locationType;
		}
	}

	return null;
});
