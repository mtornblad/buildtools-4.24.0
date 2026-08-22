/**
 * Returns the Private VLAN Ids for the given VMware Distributed Virtual Switch as an array of numbers.
 * @param {VC:VmwareDistributedVirtualSwitch} dvSwitch
 *
 * @return {Array/number}
 */
(function (dvSwitch) {
	var pvlanInfos = new Array();
	var uniqs = {};
	if ( dvSwitch != null ) {
		var pvlanConfigs = dvSwitch.config.pvlanConfig;
		// Create array of strings to return for use in workflow presentation:
		if(pvlanConfigs != null){
			for each (pvlanConfig in pvlanConfigs){
				uniqs[pvlanConfig.primaryVlanId] = pvlanConfig.primaryVlanId;
			}
			for each (cfg in pvlanConfigs){
				var y = uniqs[cfg.primaryVlanId];
			    if (y != null) {
					pvlanInfos.push(y);	
				}
				uniqs[y] = null;
			}
		}else{
			System.log("pVLAN Config is null");
		}
	}

	return pvlanInfos;
});
