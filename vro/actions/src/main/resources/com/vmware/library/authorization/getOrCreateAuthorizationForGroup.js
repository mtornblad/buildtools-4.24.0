/**
 * @param {string} authName - Authorization name
 * @param {LdapGroup} group - LDAP group
 * @param {string} description - Description (used to create authorization only)
 *
 * @return {AuthorizationElement}
 */
(function (authName, group, description) {
	if ( authName.equals("") ) {
		throw "No Authorization name provided ";
	}
	if ( group == null ) {
		throw "No LDAP group provided ";
	}
	if (! (group instanceof LdapGroup) ) {
		throw group + " is not an LdapGroup";
	}
	var element = Server.getAuthorizationElementForName(authName);
	if ( element == null ) {
		System.log(authName+" authorization element not found, create new one !");
		element = Server.createAuthorizationElement(authName, group, description);
	}
	else {
		if (group != null && element.ldapElementDn != group.dn)
			throw "ReferenceError: The authorization element found is not linked to the same group";
	}
	return element;
});
