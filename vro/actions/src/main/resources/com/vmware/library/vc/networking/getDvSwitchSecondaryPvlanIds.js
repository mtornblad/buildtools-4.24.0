/**
 * Returns the Secondary Private VLAN Ids for the given VMware Distributed Virtual Switch as an array of numbers.
 * @param {VC:VmwareDistributedVirtualSwitch} dvSwitch
 *
 * @return {Array/number}
 */
(function (dvSwitch) {
	var pvlanInfos = new Array();
	if ( dvSwitch != null ) {
		var pvlanConfigs = dvSwitch.config.pvlanConfig;
		if(pvlanConfigs != null){
			for each (pvlanConfig in pvlanConfigs){
				pvlanInfos.push(pvlanConfig.secondaryVlanId);
			}
		}else{
			System.log("pVLAN Config is null");
		}
	}
	return pvlanInfos;
});
