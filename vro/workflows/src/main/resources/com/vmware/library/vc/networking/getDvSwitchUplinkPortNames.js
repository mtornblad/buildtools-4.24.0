/**
 * Returns an array of uplinkPortName for the given VMware Distributed Virtual Switch
 * @param {VC:VmwareDistributedVirtualSwitch} dvSwitch
 *
 * @return {Array/string}
 */
(function (dvSwitch) {
	if ( dvSwitch != null ) {
		var uplinkPortPolicy = dvSwitch.config.uplinkPortPolicy;
		if (uplinkPortPolicy != null){
			return uplinkPortPolicy.uplinkPortName;
		}
	}
	return [];
});
