/**
 * Create a VirtualMachineConsolePrefrences.
 * Preferences for the legacy console application that affect the way it behaves during power operations on the virtual machine. 
 * @param {boolean} closeOnPowerOffOrSuspend - [Optional] Close the console application when the virtual machine is powered off or suspended
 * @param {boolean} enterFullScreenOnPowerOn - [Optional] Enter full screen mode when this virtual machine is powered on.
 * @param {boolean} powerOnWhenOpened - [Optional] Power on the virtual machine when it is opened in the console.
 *
 * @return {Any}
 */
(function (closeOnPowerOffOrSuspend, enterFullScreenOnPowerOn, powerOnWhenOpened) {
	var prefs = new VcVirtualMachineConsolePreferences();
	if (closeOnPowerOffOrSuspend != null) {
		prefs.closeOnPowerOffOrSuspend = closeOnPowerOffOrSuspend;
	}
	if (enterFullScreenOnPowerOn != null) {
		prefs.enterFullScreenOnPowerOn = enterFullScreenOnPowerOn;
	}
	if (powerOnWhenOpened != null) {
		prefs.powerOnWhenOpened = powerOnWhenOpened;
	}
	return prefs;
});
