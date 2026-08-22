/**
 * Create a user
 * @param {string} accountName - The account name for the user (without domain information)
 * @param {string} domainName - The domain name in Win2000 form (john@sample.com : value must be sample.com)
 * @param {string} displayName - The display name of the user
 * @param {Any} container - Container for the new user (either a Organizational Unit or a Group)
 *
 * @return {void}
 */
(function (accountName, domainName, displayName, container) {
	try {
		container.createUser(accountName , domainName , displayName);
	}
	catch (ex) {
		throw "Unable to create a new user: " + ex;
	}
});
