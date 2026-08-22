/**
 * Get all the ClusterComputeResource in a VimHost
 * @param {VC:SdkConnection} vimHost
 *
 * @return {Array/VC:ClusterComputeResource}
 */
(function (vimHost) {
	var result = new Array();
	findComputeResourceInDataCenterFolder(vimHost.rootFolder);
	return result;


	function findComputeResourceInDataCenterFolder(hostFolder) {
		for each (var dc in hostFolder.childEntity) {
			if (dc instanceof VcDatacenter) {
				findComputeResourceInDataCenter(dc);
			}
		}
		
		for each (var folder in hostFolder.childEntity) {
			if (folder instanceof VcFolder) {
				findComputeResourceInDataCenterFolder(folder);
			}
		}
	}

	function findComputeResourceInDataCenter (datacenter) {
		findComputeResourceInHostFolder(datacenter.hostFolder);
	}

	function findComputeResourceInHostFolder (hostFolder) {
		for each (var item in hostFolder.childEntity) {
			if (item instanceof VcClusterComputeResource) {
				result.push(item);
			}
		}
			
		for each (var folder in hostFolder.childEntity) {
			if (folder instanceof VcFolder) {
				findComputeResourceInHostFolder(folder);
			}
		}
	}



});
