/**
 * The Identification data object type provides information needed to join a workgroup or domain
 * @param {Credential} domainAdmin - [Optional] This is the domain user account used for authentication if the virtual machine is joining a domain. The user does not need to be a domain administrator, but the account must have the privileges required to add computers to the domain.
 * @param {string} joinDomain - [Optional] The domain that the virtual machine should join. If this value is supplied, then domainAdmin and domainAdminPassword must also be supplied, and the workgroup name must be empty.
 * @param {string} joinWorkgroup - [Optional] The workgroup that the virtual machine should join. If this value is supplied, then the domain name and authentication fields must be empty.
 *
 * @return {Any}
 */
(function (domainAdmin, joinDomain, joinWorkgroup) {
	var identification;
	try {
		checkParam();
		if(joinDomain==null && joinWorkgroup==null){
			joinWorkgroup="WORKGROUP";
		}
		identification = new VcCustomizationIdentification();
		affectParam();
		return identification;
	}
	catch (ex) {
		throw "Unable to create VcCustomizationIdentification: " + ex;
	}

	function affectParam() {
		if (joinWorkgroup == null || joinWorkgroup == "") {
			identification.domainAdmin = domainAdmin.username;
			identification.domainAdminPassword = VcPlugin.createCustomizationPasswordFromCredentials(domainAdmin, true);

			identification.joinDomain = joinDomain;
			identification.joinWorkgroup = joinWorkgroup;
		}
		else {
			identification.joinWorkgroup = joinWorkgroup;
			identification.joinDomain = null;
		}		
	}

	function checkParam() {
		if (joinDomain != null && joinDomain == "") joinDomain = null;
		if (joinWorkgroup != null && joinWorkgroup == "") joinWorkgroup = null;
		
		if (joinDomain != null && joinWorkgroup != null) throw "joinDomain and joinWorkgroup cannot be set together";
		if (joinDomain != null && (domainAdmin == null)) throw "joinDomain is set, but domainAdmin or domainAdminPassword is not set";
	}
});
