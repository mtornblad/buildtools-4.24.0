/**
 * Get a usergroup by his name in the given OU or Group (container)
 * @param {Any} container - Organizationl Unit / Group
 * @param {string} usergroupName - Name of the usergroup
 *
 * @return {AD:UserGroup}
 */
(function (container, usergroupName) {
	usergroups = container.userGroups;
	for (var index in usergroups) {
		if (usergroups[index].name.toLowerCase() == usergroupName.toLowerCase()) {
			return usergroups[index];
		}
	}
	return null;
});
