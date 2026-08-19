/**
 * sets the ChangePasswordAtNextLogon property for the given user
 * @param {AD:User} user
 * @param {boolean} changePasswordAtNextLogon
 *
 * @return {AD:User}
 */
(function (user, changePasswordAtNextLogon) {
	user.setChangePasswordAtNextLogon(changePasswordAtNextLogon);
	return user;
});
