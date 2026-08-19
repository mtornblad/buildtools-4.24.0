/**
 * Activate or deactivate a user in the Active Directory
 * @param {AD:User} user - The User to activate or deactivate
 * @param {boolean} newState - Activate or Deactivate?
 *
 * @return {void}
 */
(function (user, newState) {
	user.enabled = newState;
});
