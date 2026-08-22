/**
 * Returns the Private VLAN Type for the given private VLAN ID
 * @param {VC:VmwareDistributedVirtualSwitch} dvSwitch
 * @param {number} primaryVlanId
 * @param {number} secondaryVlanId
 *
 * @return {string}
 */
(function (dvSwitch, primaryVlanId, secondaryVlanId) {
	var vlanType = "";
	if (dvSwitch != null) {
		var pvlanConfigs = dvSwitch.config.pvlanConfig;
		if(pvlanConfigs != null){
			for each (pvlanConfig in pvlanConfigs){
				if (pvlanConfig.primaryVlanId == primaryVlanId && pvlanConfig.secondaryVlanId == secondaryVlanId){
					vlanType = pvlanConfig.pvlanType;
					break;
				}
			}
		}else{
			System.log("pVLAN Config is null");
		}
	} else {
		System.log("dvSwitch is null is null");
	}
	return vlanType;
});
