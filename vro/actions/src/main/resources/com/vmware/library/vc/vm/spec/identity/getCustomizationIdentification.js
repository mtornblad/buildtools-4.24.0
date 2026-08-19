/**
 * The Identification data object type provides information needed to join a workgroup or domain
 * @param {string} domainAdmin - [Optional] This is the domain user account used for authentication if the virtual machine is joining a domain. The user does not need to be a domain administrator, but the account must have the privileges required to add computers to the domain.
 * @param {Any} domainAdminPassword - [Optional] VimCustomizationPassword: This is the password for the domain user account used for authentication if the virtual machine is joining a domain.
 * @param {string} joinDomain - [Optional] The domain that the virtual machine should join. If this value is supplied, then domainAdmin and domainAdminPassword must also be supplied, and the workgroup name must be empty.
 * @param {string} joinWorkgroup - [Optional] The workgroup that the virtual machine should join. If this value is supplied, then the domain name and authentication fields must be empty.
 *
 * @return {Any}
 */
(function (domainAdmin, domainAdminPassword, joinDomain, joinWorkgroup) {
	var identification;
	try {
		if (!joinDomain && !joinWorkgroup) {
			joinWorkgroup="WORKGROUP";
		}
		identification = new VcCustomizationIdentification();
		affectParam();
		return identification;
	} catch (ex) {
		throw "Unable to create VcCustomizationIdentification: " + ex;
	}

	function affectParam() {
		if (domainAdmin) identification.domainAdmin = domainAdmin;
		if (domainAdminPassword) identification.domainAdminPassword = domainAdminPassword;
		if (joinDomain) identification.joinDomain = joinDomain;
		if (joinWorkgroup) identification.joinWorkgroup = joinWorkgroup;
	}
});
