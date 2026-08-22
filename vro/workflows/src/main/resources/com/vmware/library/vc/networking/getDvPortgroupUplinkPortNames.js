/**
 * Returns an array of uplinkPortName for the given VMware Distributed Portgroup
 * @param {VC:DistributedVirtualPortgroup} dvPortgroup
 *
 * @return {Array/string}
 */
(function (dvPortgroup) {
	var dvSwitch = dvPortgroup.config.distributedVirtualSwitch;
	return System.getModule("com.vmware.library.vc.networking").getDvSwitchUplinkPortNames(dvSwitch);
});
