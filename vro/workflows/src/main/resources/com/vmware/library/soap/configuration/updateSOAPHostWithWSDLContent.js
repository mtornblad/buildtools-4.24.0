/**
 * Updates the specified SOAPHost from the plug-in's repository.
 * @param {string} id - The name of the SOAP host to be updated
 * @param {string} newName - The new name of the SOAP host
 * @param {string} wsdlContent - Content of the new WSDL file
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
(function (id, newName, wsdlContent, newConnectionTimeout, newRequestTimeout, newAuthenticationType, newSessionMode, newUsername, newPassword, newDomain, newWorkstation, spn, proxyHost, proxyPort) {
	var host = SOAPHostManager.getHost(id);

	host.name = newName;
	host.wsdlLocal = true;
	host.wsdlUri = "";
	host.preferredEndpointURL = null;
	host.wsdlFileContent = wsdlContent;
	host.connectionTimeout = newConnectionTimeout;
	host.requestTimeout = newRequestTimeout;
	host.authentication = System.getModule("com.vmware.library.soap.configuration").getSOAPAuthentication(newAuthenticationType, newSessionMode, newUsername, newPassword, newDomain, newWorkstation, spn);
	host.proxyHost = proxyHost;
	host.proxyPort = proxyPort;

	host = SOAPHostManager.updateHost(host);

	System.log("SOAP host updated: " + host);

	return host;
});
