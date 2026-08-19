/**
 * The GuiUnattended type maps to the GuiUnattended key in the sysprep.inf answer file. These values are plugged directly into the sysprep.inf file that VirtualCenter stores on the target virtual disk.
 * @param {boolean} autoLogon - Flag to determine whether or not the machine automatically logs on as Administrator
 * @param {number} autoLogonCount - If the AutoLogon flag is set, then the AutoLogonCount property specifies the number of times the machine should automatically log on as Administrator
 * @param {Any} password - [Optional] VimCustomizationPassword: The new administrator password for the machine. To specify that the password should be set to blank (that is, no password), set the password value to NULL. Because of encryption, "" is NOT a valid value.
 * @param {number} timeZone - The time zone for the new virtual machine. Numbers correspond to time zones listed in sysprep documentation
 *
 * @return {Any}
 */
(function (autoLogon, autoLogonCount, password, timeZone) {
	var guiUnattended;

	try {
		guiUnattended = new VcCustomizationGuiUnattended();
		affectParams();
		return guiUnattended;
	}
	catch (ex) {
		throw "Unable to create VcCustomizationGuiUnattended: " + ex;
	}


	function affectParams() {
		guiUnattended.autoLogon = autoLogon;
		guiUnattended.autoLogonCount = autoLogonCount;
		guiUnattended.password = password;
		guiUnattended.timeZone = timeZone;
	}
});
