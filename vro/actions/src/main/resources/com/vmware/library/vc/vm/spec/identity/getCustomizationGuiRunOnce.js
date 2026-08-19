/**
 * The commands listed in the GuiRunOnce data object type are executed when a user logs on the first time after customization completes. The logon may be driven by the AutoLogon setting. 
 * @param {Array/string} commandList - A list of commands to run at first user logon, after guest customization.
 *
 * @return {Any}
 */
(function (commandList) {
	if (commandList == null) {
		throw "Unable to create VcCustomizationGuiRunOnce. Reason: commandList cannot be null";
	}
	var result =  new VcCustomizationGuiRunOnce();
	result.commandList = commandList;
	return result;
});
