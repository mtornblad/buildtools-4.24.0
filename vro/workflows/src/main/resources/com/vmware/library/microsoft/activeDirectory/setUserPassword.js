/**
 * Sets the user password to the given password string
 * @param {AD:User} user
 * @param {SecureString} password
 *
 * @return {AD:User}
 */
(function (user, password) {
	user.setPassword(password);
	return user;
});
