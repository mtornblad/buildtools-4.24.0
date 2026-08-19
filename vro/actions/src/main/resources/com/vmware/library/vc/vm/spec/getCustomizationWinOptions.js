/**
 * Optional operations supported by the customization process for Windows. 
 * @param {boolean} changeSID - The customization process should modify the machine's security identifier (SID).
 * @param {boolean} deleteAccounts - If deleteAccounts is true, then all user accounts are removed from the system as part of the customization. Mini-setup creates a new Administrator account with a blank password.
 *
 * @return {Any}
 */
(function (changeSID, deleteAccounts) {
	var options = new VcCustomizationWinOptions();
	options.changeSID = changeSID;
	options.deleteAccounts = deleteAccounts;
	return options;
});
