/**
 * Adds a SOAPHost object to the plug-in's repository.
 * @param {string} name - Name of the host
 * @param {string} wsdlContent - Content of a WSDL file
 * @param {number} connectionTimeout - Connection timeout in seconds
 * @param {number} requestTimeout - Request timeout in seconds
 * @param {string} authenticationType - Authentication type
 * @param {string} sessionMode - Session mode
 * @param {string} username - User name
 * @param {SecureString} password - Password
 * @param {string} domain - NTLM domain
 * @param {string} workstation - NTLM workstation
 * @param {string} spn - Kerberos service SPN
 * @param {string} proxyHost - Proxy host
 * @param {number} proxyPort - Proxy port
 *
 * @return {SOAP:Host}
 */
(function (name, wsdlContent, connectionTimeout, requestTimeout, authenticationType, sessionMode, username, password, domain, workstation, spn, proxyHost, proxyPort) {
	var host = new SOAPHost();
	host.name = name;
	host.wsdlLocal = true;
	host.wsdlFileContent = wsdlContent;
	host.connectionTimeout = connectionTimeout;
	host.requestTimeout = requestTimeout;
	host.authentication = System.getModule("com.vmware.library.soap.configuration").getSOAPAuthentication(authenticationType, sessionMode, username, password, domain, workstation, spn);
	host.proxyHost = proxyHost;
	host.proxyPort = proxyPort;
	host = SOAPHostManager.addHost(host);

	System.log("SOAP host added: " + host);

	return host;
});
