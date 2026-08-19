/**
 * Shuts down the virtual machine's guest OS and waits for a specified period of time before throwing an error if the virtual machine is still not powered off. If the timeout is set to 0, the action does not wait.
 * @param {VC:VirtualMachine} vm
 * @param {number} timeout - Timeout in minutes [min]
 * @param {number} polling - Polling rate in seconds [s]
 *
 * @return {void}
 */
(function (vm, timeout, polling) {
	if (timeout == null) {
		timeout = 0;
	}
	timeout *= 60;

	vm.shutdownGuest();
	while(true){
		var status = vm.runtime.powerState.value;
		if(status == "poweredOff") {
			break;
		}
		if (timeout <= 0) {
			throw "Timeout: VM '" + vm.name + "' is still powered on";
		}
		timeout -= polling;
		System.sleep(polling * 1000);
	}
});
