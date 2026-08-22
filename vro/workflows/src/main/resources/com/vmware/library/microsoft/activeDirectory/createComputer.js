/**
 * Create a computer in the Active Directory
 * @param {Any} parent - Parent for the new computer
 * @param {string} computerName - Name for the new computer
 * @param {string} domainName - Domain name if provided
 *
 * @return {void}
 */
(function (parent, computerName, domainName) {
	parent.createComputer(computerName, domainName);
});
