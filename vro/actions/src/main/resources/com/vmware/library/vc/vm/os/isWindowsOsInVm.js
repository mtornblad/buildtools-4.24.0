/**
 * Return true if the OS is a Windows.
 * @param {VC:VirtualMachine} vm
 *
 * @return {boolean}
 */
(function (vm) {
	var guestId = vm.config.guestId;
	System.log(guestId.substring(0,3))
	return (guestId.substring(0,3) == "win");
});
