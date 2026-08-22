/**
 * Creates computer with password in the Active Directory.
 * @param {Any} container - Parent container for the new computer
 * @param {string} computerName
 * @param {string} domainName
 * @param {SecureString} password
 *
 * @return {string}
 */
(function (container, computerName, domainName, password) {
	try {
		container.createComputerWithPassword(computerName, domainName ,password);
	}
	catch (ex) {
		throw "Unable to create new computer " + ex;
	}
});
