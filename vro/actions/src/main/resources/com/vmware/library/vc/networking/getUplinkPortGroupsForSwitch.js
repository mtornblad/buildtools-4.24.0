/**
 * @param {VC:VmwareDistributedVirtualSwitch} dvSwitch
 *
 * @return {Array/Any}
 */
(function (dvSwitch) {
	var result = new Array();
	if (dvSwitch != null) {
		for (var i in dvSwitch.portgroup) {
			var port = VcPlugin.convertToVimManagedObject(dvSwitch, dvSwitch.portgroup[i]);
			result.push(port);
		}
	}
	return result;
});
