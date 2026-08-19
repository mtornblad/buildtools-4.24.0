/**
 * Returns the Secondary Private VLAN Ids for the given VMware Distributed Virtual Switch as an array of numbers.
 * @param {VC:VmwareDistributedVirtualSwitch} dvSwitch
 * @param {string} primaryVlanId
 *
 * @return {Array/number}
 */
(function (dvSwitch, primaryVlanId) {
	var pvlanInfos = new Array();
	if (dvSwitch != null) {
		var pvlanConfigs = dvSwitch.config.pvlanConfig;
		// Create array of strings to return for use in workflow presentation:
		if(pvlanConfigs != null){
			//System.log("Checking pVLAN Configs: "+pvlanConfigs.length);
			for each (pvlanConfig in pvlanConfigs){
				//System.log("pvlanType: "+pvlanConfig.pvlanType);
				//System.log("primaryVlanId: "+pvlanConfig.primaryVlanId);
				//System.log("secondaryVlanId: "+pvlanConfig.secondaryVlanId);
				if ( pvlanConfig.primaryVlanId == primaryVlanId ) {
					pvlanInfos.push(pvlanConfig.secondaryVlanId);
				}
			}
		}else{
			System.log("pVLAN Config is null");
		}
	}
	return pvlanInfos;
});
