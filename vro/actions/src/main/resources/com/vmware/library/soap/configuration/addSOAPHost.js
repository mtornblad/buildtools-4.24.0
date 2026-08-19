/**
 * Adds a SOAPHost object to the plug-in's repository.
 * @param {string} name - Name of the SOAP host
 * @param {string} wsdlUri - URI to the WSDL file of the external service
 * @param {number} connectionTimeout - Connection timeout in seconds
 * @param {number} requestTimeout - Request timeout in seconds
 * @param {string} authenticationType - Authentication type
 * @param {string} sessionMode - Session mode
 * @param {string} username - User name
 * @param {SecureString} password - Password
 * @param {string} domain - NTLM domain
 * @param {string} workstation - NTLM workstation
 * @param {string} spn - Kerberos service SPN
 * @param {string} proxyHost - Porxy host
 * @param {number} proxyPort - Proxy port
 * @param {string} keyId - PrivateKeyEntry Id
 *
 * @return {SOAP:Host}
 */
(function (name, wsdlUri, connectionTimeout, requestTimeout, authenticationType, sessionMode, username, password, domain, workstation, spn, proxyHost, proxyPort, keyId) {
	var host = new SOAPHost();
	host.name = name;
	host.wsdlUri = wsdlUri;
	host.connectionTimeout = connectionTimeout;
	host.requestTimeout = requestTimeout;
	host.authentication = System.getModule("com.vmware.library.soap.configuration").getSOAPAuthentication(authenticationType, sessionMode, username, password, domain, workstation, spn);
	host.proxyHost = proxyHost;
	host.proxyPort = proxyPort;
	host = SOAPHostManager.addHost(host);

	System.log("SOAP host added: " + host);

	return host;
});
