/**
 * Check that basics inputs parameters of a Clone workflows are all part of the same vimHost (Virutal Center)
 * @param {VC:VirtualMachine} vm - VM to clone
 * @param {VC:VmFolder} folder - Target folder
 * @param {VC:Datastore} datastore - Target datastore
 * @param {VC:HostSystem} host - Target host
 * @param {VC:ResourcePool} pool - Target pool
 *
 * @return {void}
 */
(function (vm, folder, datastore, host, pool) {
	if (vm != null) {
		var vcenter = vm.vimHost;
	}
	if (folder != null && folder.vimHost != vcenter) throw "Target folder is not part of the same VI Server as the source VM";
	if (datastore != null && datastore.vimHost != vcenter) throw "Target datastore is not part of the same VI Server as the source VM";
	if (host != null && host.vimHost != vcenter) throw "Target host is not part of the same VI Server as the source VM";
	if (pool != null && pool.vimHost != vcenter) throw "Target pool is not part of the same VI Server as the source VM";
});
