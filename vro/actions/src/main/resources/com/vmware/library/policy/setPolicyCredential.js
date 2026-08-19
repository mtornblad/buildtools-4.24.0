/**
 * Allow to change a user credential running a policy
 * 
 * If the credential is not valid, exception is thrown.
 * @param {Policy} thePolicy
 * @param {Credential} newCredential
 *
 * @return {void}
 */
(function (thePolicy, newCredential) {
	if (Server.isValidLdapCredential(newCredential) == false) {
		throw "BadCredential: The provided credential cannot be logged in";
	}
	thePolicy.credential = newCredential;
});
