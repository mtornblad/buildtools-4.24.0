/**
 * The LicenseFilePrintData type maps directly to the LicenseFilePrintData key in the sysprep.inf answer file.
 * @param {VC:CustomizationLicenseDataMode} autoMode - Server licensing mode
 * @param {number} autoUsers - This key is valid only if AutoMode = PerServer.
 *
 * @return {Any}
 */
(function (autoMode, autoUsers) {
	var license;
	try {
		license = new VcCustomizationLicenseFilePrintData();
		affectParam();
		return license;
	}
	catch (ex) {
		throw "Unable to create VcCustomizationLicenseFilePrintData: " + ex;
	}

	function affectParam() {
		//if (autoMode != null)
		license.autoMode = VcCustomizationLicenseDataMode.fromString(autoMode.name);
		if (autoUsers != null && autoUsers >= 0)
			license.autoUsers = autoUsers;
		else
			System.debug("autoUsers is " + autoUsers);
	}
});
