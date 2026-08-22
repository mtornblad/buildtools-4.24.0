/**
 * @param {string} authName - Base name for authorization
 * @param {LdapGroup} ldapGroup - LDAP group
 * @param {Any} object - Object to remove reference for the given authorization
 * @param {string} relation - relation anme
 *
 * @return {void}
 */
(function (authName, ldapGroup, object, relation) {
	if ( authName.equals("") ) {
		throw "No Authorization name provided ";
	}
	if ( ldapGroup == null ) {
		throw "No LDAP group provided ";
	}
	if (! (ldapGroup instanceof LdapGroup) ) {
		throw ldapGroup + " is not an LdapGroup";
	}
	if ( object == null ) {
		throw "No Reference object provided ";
	}
	var element = Server.getAuthorizationElementForName(authName);
	if ( element == null ) {
		throw "The authorization element " + authName + " doesn't exist !";
	}
	else {
		if (ldapGroup != null && element.ldapElementDn != ldapGroup.dn)
			throw "ReferenceError: The authorization element found is not linked to the same group";
	}
	element.removeReference(object, relation);
});
