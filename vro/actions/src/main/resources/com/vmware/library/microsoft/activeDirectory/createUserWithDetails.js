/**
 * Create a user and sets its password
 * @param {string} accountName - The account name for the user (without domain information)
 * @param {SecureString} password - The password to set to the user
 * @param {SecureString} confirmPassword - Confirmation of the user's password
 * @param {string} domainName - The domain name in Win2000 form (john@sample.com : value must be sample.com)
 * @param {string} displayName - The display name of the user
 * @param {Any} container - Container for the new user (either a Organizational Unit or a Group)
 * @param {string} firstName - First name
 * @param {string} lastName - Last name
 *
 * @return {void}
 */
(function (accountName, password, confirmPassword, domainName, displayName, container, firstName, lastName) {
	if(password){
		if(password != confirmPassword){
			throw "Unable to create a new user: Password not confirmed";
		}
	}
	try {
		container.createUserWithDetails(accountName, password, domainName , displayName, firstName, lastName);
	}
	catch (ex) {
		throw "Unable to create a new user: " + ex;
	}
});
