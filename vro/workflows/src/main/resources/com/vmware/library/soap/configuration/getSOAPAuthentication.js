/**
 * Gets a SOAP authentication object.
 * @param {string} authenticationType - Authentication type
 * @param {string} sessionMode - Session mode
 * @param {string} username - User name
 * @param {SecureString} password - Password
 * @param {string} domain - NTLM domain
 * @param {string} workstation - NTLM workstation
 * @param {string} spn - Kerberos service SPN
 *
 * @return {Any}
 */
(function (authenticationType, sessionMode, username, password, domain, workstation, spn) {
	var authParams = [];
	if (authenticationType != "None") {
		authParams = [sessionMode, username, password, domain, workstation, spn];
	}
	return SOAPAuthenticationManager.createAuthentication(authenticationType, authParams);
});
