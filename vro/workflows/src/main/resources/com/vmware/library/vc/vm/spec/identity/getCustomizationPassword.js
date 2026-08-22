/**
 * Contains a password string and a flag that specifies whether the string is in plain text or encrypted. 
 * @param {boolean} plainText - Flag to specify whether or not the password is in plain text, rather than encrypted.
 * @param {string} value - The password string. It is encrypted if the associated plainText flag is false.
 *
 * @return {Any}
 */
(function (plainText, value) {
	try {
		if (plainText == null) throw "plainText cannot be null";
	//	if (value == null) throw "value cannot be null";
	if (value == null) value = "";
	//	return new VcCustomizationPassword(plainText, value);
		var password = new VcCustomizationPassword();
		password.plainText = plainText;
		password.value = value;
		return password;
	}
	catch (ex) {
		throw "Unable to create VcCustomizationPassword: " + ex;
	}
});
