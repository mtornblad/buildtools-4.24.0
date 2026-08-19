/**
 * Updates the specified SOAPHost from the plug-in's repository.
 * @param {string} id - The id of the SOAP host to be updated
 * @param {string} newName - The new name of the SOAP host
 * @param {string} newWsdlUri - The new URI to the WSDL file of the external service
 * @param {number} newConnectionTimeout - The new connection timeout in seconds
 * @param {number} newRequestTimeout - The new request timeout in seconds
 * @param {string} newAuthenticationType - The new authentication type
 * @param {string} newSessionMode - The new session mode
 * @param {string} newUsername - The new user name
 * @param {SecureString} newPassword - The new password
 * @param {string} newDomain - The new NTLM domain
 * @param {string} newWorkstation - The new NTLM workstation
 * @param {string} spn - The new Kerberos SPN
 * @param {string} proxyHost - Proxy host
 * @param {number} proxyPort - Proxy port
 *
 * @return {SOAP:Host}
 */
(function (id, newName, newWsdlUri, newConnectionTimeout, newRequestTimeout, newAuthenticationType, newSessionMode, newUsername, newPassword, newDomain, newWorkstation, spn, proxyHost, proxyPort) {
	var host = SOAPHostManager.getHost(id);

	host.name = newName;
	host.wsdlUri = newWsdlUri;
	host.wsdlLocal = false;
	host.preferredEndpointURL = null;
	host.connectionTimeout = newConnectionTimeout;
	host.requestTimeout = newRequestTimeout;
	host.authentication = System.getModule("com.vmware.library.soap.configuration").getSOAPAuthentication(newAuthenticationType, newSessionMode, newUsername, newPassword, newDomain, newWorkstation, spn);
	host.proxyHost = proxyHost;
	host.proxyPort = proxyPort;

	host = SOAPHostManager.updateHost(host);

	System.log("SOAP host updated: " + host);

	return host;
});
