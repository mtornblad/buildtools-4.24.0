/**
 * Add an object/relation to an authorization. If the authoriation does not exist, the action create it.
 * @param {string} authName - Name of the authorization element to look for or create
 * @param {string} description - Only used if creating authorization element
 * @param {LdapUser} ldapUser - LDAP user associated with authorization
 * @param {Any} object - Object to set authorization
 * @param {string} relation - relation name
 *
 * @return {AuthorizationElement}
 */
(function (authName, description, ldapUser, object, relation) {
	var element = System.getModule("com.vmware.library.authorization").getOrCreateAuthorizationForUser(authName,ldapUser,description);
	element.addReference(object, relation);
	return element;
});
