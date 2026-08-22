/**
 * Personal data pertaining to the owner of the virtual machine.
 * 
 * @param {Any} computerName - VimCustomizationName: The computer name of the (Windows) virtual machine.
 * @param {string} fullName - User's full name.
 * @param {string} orgName - User's organization.
 * @param {string} productId - Microsoft Sysprep requires that a valid serial number be included in the answer file when mini-setup runs. This serial number is ignored if the original guest operating system was installed using a volume-licensed CD.
 *
 * @return {Any}
 */
(function (computerName, fullName, orgName, productId) {
	var userData;
	try {
		userData = new VcCustomizationUserData();
		affectParams();
		return userData;
	}
	catch (ex) {
		throw "Unable to create VcCustomizationUserData: " + ex;
	}

	function affectParams() {
		userData.computerName = computerName;
		userData.fullName = fullName;
		userData.orgName = orgName;
		userData.productId = productId;
	}
});
