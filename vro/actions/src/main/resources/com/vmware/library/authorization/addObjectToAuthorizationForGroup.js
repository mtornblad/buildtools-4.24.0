/**
 * Add an object/relation to an authorization. If the authoriation does not exist, the action create it.
 * @param {string} authName - Name the authorization element to lokk for or create
 * @param {string} description - Only used if creation the auth element
 * @param {LdapGroup} ldapGroup - ldap group associated with the authorization
 * @param {Any} object - Object to set authorization
 * @param {string} relation - Relation name
 *
 * @return {AuthorizationElement}
 */
(function (authName, description, ldapGroup, object, relation) {
	var element = System.getModule("com.vmware.library.authorization").getOrCreateAuthorizationForGroup(authName,ldapGroup,description);
	element.addReference(object, relation);
	return element;
});
