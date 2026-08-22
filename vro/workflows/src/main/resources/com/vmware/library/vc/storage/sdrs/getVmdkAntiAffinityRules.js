/**
 * List names of VMDK anti-affinity rules for a datastore cluster.
 * @param {VC:StoragePod} storagePod - Datastore cluster
 *
 * @return {Array/string}
 */
(function (storagePod) {
	var vmCfg = storagePod.podStorageDrsEntry.storageDrsConfig.vmConfig;
	var ret = new Array();
	for (var i in vmCfg) {
		if (vmCfg[i].intraVmAntiAffinity != null) {
			ret.push(vmCfg[i].intraVmAntiAffinity.name);
		}
	}
	return ret;
});
