/**
 * Returns the Private VLAN Type for the given private VLAN ID
 * @param {VC:DistributedVirtualPortgroup} dvSwitch
 * @param {number} vlanId
 *
 * @return {string}
 */
(function (dvSwitch, vlanId) {
	var vlanType = "";
	if (dvSwitch != null) {
		var pvlanConfigs = dvSwitch.config.pvlanConfig;
		// Create array of strings to return for use in workflow presentation:
		if(pvlanConfigs != null){
			//System.log(vlanIdg pVLAN Configs: vlanIdonfigs.length);
			for each (pvlanConfig in pvlanConfigs){
				//System.log(vlanType: vlanConfig.pvlanType);
				//System.log("primaryVlanId: "+pvlanConfig.primaryVlanId);
				//System.log("secondaryVlanId: "+pvlanConfig.secondaryVlanId);
				if (pvlanConfig.primaryVlanId == vlanId){
					vlanType = pvlanConfig.pvlanType;
					break;
				}
			}
		}else{
			System.log("pVLAN Config is null");
		}
	}
	return vlanType;
});
