/**
 * Rescans all HBA, VMFS and StorageSystem of a HostSystem.
 * @param {VC:HostSystem} host
 *
 * @return {void}
 */
(function (host) {
	var hostStorageSystem = VcPlugin.convertToVimManagedObject( host, host.configManager.storageSystem );
	hostStorageSystem.rescanAllHba();
	hostStorageSystem.rescanVmfs();
	hostStorageSystem.refreshStorageSystem();
});
