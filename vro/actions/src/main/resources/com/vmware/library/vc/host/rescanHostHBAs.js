/**
 * @param {VC:HostSystem} host - The host to rescan
 *
 * @return {void}
 */
(function (host) {
	System.log("rescanning HBAs on host '" + host.name + "'... please wait...");
	try {
		var myStorageSystem = VcPlugin.convertToVimManagedObject(host,host.configManager.storageSystem);
		task = myStorageSystem.rescanAllHba();
		task = myStorageSystem.rescanVmfs();
		task = myStorageSystem.refreshStorageSystem();
	}
	catch (ex) {
		System.error("Error when rescanning VMFS. Reason: " + ex);
		throw("Error when rescanning VMFS. Reason: " + ex);
	}
});
