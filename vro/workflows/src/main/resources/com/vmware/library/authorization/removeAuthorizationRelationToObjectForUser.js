/**
 * @param {string} authName - Base name for authorization
 * @param {LdapUser} ldapUser - LDAP user
 * @param {Any} object - Object to remove reference for the given authorization
 * @param {string} relation - relation name
 *
 * @return {void}
 */
(function (authName, ldapUser, object, relation) {
	if ( authName.equals("") ) {
		throw "No Authorization name provided ";
	}
	if ( ldapUser == null ) {
		throw "No LDAP user provided ";
	}

	if (! (ldapUser instanceof LdapUser) ) {
		throw ldapUser + " is not an LdapUser";
	}
	if ( object == null ) {
		throw "No Reference object provided ";
	}
	var element = Server.getAuthorizationElementForName(authName);
	if ( element == null ) {
		throw "The authorization element "+authName+" doesn't exist !";
	}
	else {
		if (ldapUser != null && element.ldapElementDn != ldapUser.dn)
			throw "ReferenceError: The authorization element found is not linked to the same user";
	}
	element.removeReference(object, relation);
});
