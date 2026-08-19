/**
 * Returns the Primary Private VLAN Ids for the given VMware Distributed Virtual Portgroup as an array of numbers.
 * @param {VC:DistributedVirtualPortgroup} dvPortgroup
 *
 * @return {Array/number}
 */
(function (dvPortgroup) {
	if (dvPortgroup != null) {
		var dvSwitch = dvPortgroup.config.distributedVirtualSwitch;
		return System.getModule("com.vmware.library.vc.networking").getDvSwitchPvlanIds(dvSwitch);
	} else {
		return [];
	}
});
