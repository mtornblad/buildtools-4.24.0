/**
 * Create a new Usergroup in the given container (OU or Group)
 * @param {string} groupName - The name for the user group
 * @param {Any} container - Container for the new user group (either a Organizational Unit or a Group)
 *
 * @return {void}
 */
(function (groupName, container) {
	container.createUserGroup(groupName);
});
