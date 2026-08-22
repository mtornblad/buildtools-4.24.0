/**
 * Check if there is virtual nic associated to a portgroup
 * @param {VC:HostSystem} host - Host system
 * @param {string} portgroupName - Portgroup name
 *
 * @return {boolean}
 */
(function (host, portgroupName) {
	if ( host != null && host.configManager.networkSystem.networkInfo.vnic != null ) {
		for each (vnic in host.configManager.networkSystem.networkInfo.vnic) {
			System.log("Checking vnic [key: " + vnic.key + "; device: " + vnic.device + "]");
			if ( vnic.portgroup == portgroupName ) {
				return true;
			}
		}
	}
	return false;
});
