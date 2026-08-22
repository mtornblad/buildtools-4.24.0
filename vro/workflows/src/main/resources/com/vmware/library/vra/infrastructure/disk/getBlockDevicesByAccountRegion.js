/**
 * Get Block Devices for a given Cloud Account Region.
 * @param {VRA:Region} cloudAccountRegion - VMware Cloud Foundation Automation Region
 *
 * @return {Array/VRA:BlockDevice}
 */
(function (cloudAccountRegion) {
	var host = cloudAccountRegion.host;
	var externalRegionId = cloudAccountRegion.externalRegionId;
	return VraEntitiesFinder.getBlockDevices(host, "externalRegionId eq '" + externalRegionId + "'");
});
