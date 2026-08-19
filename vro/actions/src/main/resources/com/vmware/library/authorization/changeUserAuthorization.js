/**
 * @param {AuthorizationElement} authorizationElement
 * @param {LdapUser} newLdapUser
 *
 * @return {void}
 */
(function (authorizationElement, newLdapUser) {
	if ( newLdapUser == null ) {
		throw "No LDAP user provided ";
	}
	if (! (newLdapUser instanceof LdapUser) ) {
		throw newLdapUser + " is not an LdapUser";
	}
	authorizationElement.ldapElement = newLdapUser;
});
