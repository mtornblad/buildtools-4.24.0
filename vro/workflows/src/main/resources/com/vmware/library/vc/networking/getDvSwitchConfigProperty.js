/**
 * @param {VC:VmwareDistributedVirtualSwitch} dvSwitch
 * @param {string} property
 *
 * @return {Any}
 */
(function (dvSwitch, property) {
	if ( dvSwitch != null ) {
		try {
			return eval("dvSwitch.config."+property);
		} catch(e) {
			return "";
		}
	} else {
		return "";
	}	
});
