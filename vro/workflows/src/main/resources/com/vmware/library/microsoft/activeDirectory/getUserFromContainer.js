/**
 * Get a user by his name in the given OU or Group (container)
 * @param {Any} container - Container (Group) or OU in which get the user
 * @param {string} accountName - Account name to look for
 *
 * @return {AD:User}
 */
(function (container, accountName) {
	var users = container.users;
	for (var i in users) {
		if(users[i].accountName == accountName) {
			return users[i];
		}
	}
	return null;
});
