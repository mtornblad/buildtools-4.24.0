/**
 * @param {VC:DistributedVirtualPortgroup} dvPortGroup
 * @param {string} property
 *
 * @return {Any}
 */
(function (dvPortGroup, property) {
	if ( dvPortGroup != null ) {
		try {
			return eval("dvPortGroup.config." + property);
		} catch (e) {
			return "";
		}
	} else {
		return "";
	}
});
