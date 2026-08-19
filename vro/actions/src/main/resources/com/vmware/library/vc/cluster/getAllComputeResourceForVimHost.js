/**
 * Get all ComputeResource (Non cluster) in a VimHost
 * @param {VC:SdkConnection} vimHost
 *
 * @return {Array/VC:ComputeResource}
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
			if (item instanceof VcComputeResource) {
				result.push(item);
			}
		}
			
		var folders = hostFolder.folder;
		for each (var folder in hostFolder.childEntity) {
			if (folder instanceof VcFolder) {
				findComputeResourceInHostFolder(folder);
			}
		}
	}
});
