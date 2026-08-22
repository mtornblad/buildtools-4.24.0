/**
 * @param {AuthorizationElement} authorizationElement
 * @param {LdapGroup} newLdapGroup
 *
 * @return {void}
 */
(function (authorizationElement, newLdapGroup) {
	if ( newLdapGroup == null ) {
		throw "No LDAP group provided ";
	}
	if (! (newLdapGroup instanceof LdapGroup) ) {
		throw newLdapGroup + " is not an LdapGroup";
	}

	authorizationElement.ldapElement = newLdapGroup;
});
