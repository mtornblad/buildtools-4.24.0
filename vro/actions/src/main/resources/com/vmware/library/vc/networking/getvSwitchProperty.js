/**
 * @param {VC:HostSystem} host
 * @param {string} name
 * @param {string} propName
 *
 * @return {string}
 */
(function (host, name, propName) {
	if ( host != null ) {
		var temp = VcPlugin.toManagedObject(host, host.configManager.networkSystem).networkInfo.vswitch;
		if ( temp != null ) {
			for(var i in temp) {
				if (temp[i].name == name) {
					var spec = temp[i].spec;
					try {
						return eval("spec." + propName);
					} catch (e) {
						return "";
					}
				}			
			}
		}
	}
});
