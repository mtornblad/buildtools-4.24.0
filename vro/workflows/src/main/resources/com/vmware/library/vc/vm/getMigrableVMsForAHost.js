/**
 * Returns all the VMs that could be started on a given Host, except the one already running on this host.
 * @param {VC:HostSystem} host
 *
 * @return {Array/VC:VirtualMachine}
 */
(function (host) {
	var result = new Array();

	for each (var datastore in host.datastore) {
		for each (var vm in datastore.vm) {
			if (checkVMaccessHost(vm, host)) {
				result.push(vm);
			}
		}
	}

	return result;

	function checkVMaccessHost (vm, host) {  // as boolean
		if (vm != null && vm.runtime != null && vm.runtime.host!= null && vm.runtime.host.sdkId == host.sdkId) {
			return false;
		}
		for each (var datastore in vm.datastore) {
			for each (var hostMount in datastore.host) {
				System.debug(hostMount.key + " ?= " + host);
				if (hostMount.key == host)
					return true;
			}
		}
		return false;
	}
});
