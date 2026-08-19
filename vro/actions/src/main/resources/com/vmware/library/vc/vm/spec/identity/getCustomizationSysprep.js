/**
 * An object representation of a Windows sysprep.inf answer file. The sysprep type encloses all the individual keys listed in a sysprep.inf file. For more detailed information, see the document Windows 2000 Unattended Setup Guide.
 * @param {Any} guiRunOnce - [Optional] VimCustomizationGuiRunOnce: An object representation of the sysprep GuiRunOnce key.
 * @param {Any} guiUnattended - VimCustomizationGuiUnattended: An object representation of the sysprep GuiUnattended key. VimCustomizationGuiUnattended:
 * @param {Any} identification - VimCustomizationIdentification: An object representation of the sysprep Identification key.
 * @param {Any} licenseFilePrintData - [Optional] VimCustomizationLicenseFilePrintData: An object representation of the sysprep LicenseFilePrintData key. Required only for Windows 2000 Server and Windows Server 2003.
 * @param {Any} userData - VimCustomizationUserData: An object representation of the sysprep UserData key.
 *
 * @return {Any}
 */
(function (guiRunOnce, guiUnattended, identification, licenseFilePrintData, userData) {
	var sysprep;
	try {
		sysprep = new VcCustomizationSysprep();
		affectParams();
		return sysprep;
	}
	catch (ex) {
		throw "Unable to create VcCustomizationSysprep: " + ex;
	}

	function affectParams() {
		sysprep.guiRunOnce = guiRunOnce;
		sysprep.guiUnattended = guiUnattended;
		sysprep.identification = identification;
		sysprep.licenseFilePrintData = licenseFilePrintData;
		sysprep.userData = userData;
	}
});
