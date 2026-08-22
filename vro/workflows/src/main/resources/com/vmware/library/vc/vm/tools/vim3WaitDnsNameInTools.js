/**
 * Wait for a given name in the DNS guest informations (VMware tools).
 * 
 * Exception:
 * - Timeout: When timeout is reached
 * @param {VC:VirtualMachine} vm - VM in which the action look to get the new DNS Name
 * @param {number} pollingRate - Time between all request information on the tools [seconds]
 * @param {string} dnsNameToWait - Define a specific DNS name to wait for (either in compute.dunes.ch or compute form)
 * @param {number} timeout - Timeout before throwing a timeout exception [minutes]
 * @param {boolean} addNumberToName - Specify if the DNS name has an automatically number added at end (not known at clone time)
 *
 * @return {void}
 */
(function (vm, pollingRate, dnsNameToWait, timeout, addNumberToName) {
	if (vm == null) throw "ReferenceError: vm is not defined for waiting for the DNS name";
	if (vm.name == null) throw "ReferenceError: vm is not initialized for waiting for the DNS name";

	timeout = timeout * 60;

	while (true) {
		if (vm.guest != null) {
			if (vm.guest.toolsStatus == VcVirtualMachineToolsStatus.toolsOk || vm.guest.toolsStatus == VcVirtualMachineToolsStatus.toolsOld) {
				if (vm.guest.guestState == "running") {
					hostname = vm.guest.hostName;
					if (hostname.indexOf(".") > 0) {
						if (dnsNameToWait.indexOf(".") > 0 && hostname.toLowerCase() == dnsNameToWait.toLowerCase()) {
							break;
						}
						if (dnsNameToWait.indexOf(".") < 0) {
							if (hostname.substring(0, hostname.indexOf(".")).toLowerCase() == dnsNameToWait.toLowerCase()) {
								break;
							}
						}
					}
					else {
						if (dnsNameToWait.indexOf(".") > 0 ) {
							if (dnsNameToWait.substring(0, dnsNameToWait.indexOf(".")).toLowerCase() == hostname.toLowerCase()) {
								break;
							}
						}
						if (dnsNameToWait.indexOf(".") < 0 && hostname.toLowerCase() == dnsNameToWait.toLowerCase()) {
							break;
						}
					}
				}
			}
		}
		// wait the poolingRate
		System.sleep(pollingRate * 1000);
		// test timeout
		timeout -= pollingRate;
		if (timeout <= 0) {
			throw "Timeout: Unable to get a DNS name for the VM before reaching the Timeout";
		}
	}

	System.log("Found name '" + hostname + "' for VM '" + vm.name + "'");
});
