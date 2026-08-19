/**
 * Removes a SOAPHost object from the plug-in's repository.
 * @param {string} id - The id of the host to be removed
 *
 * @return {SOAP:Host}
 */
(function (id) {
	var host = SOAPHostManager.removeHost(id);

	System.log("SOAP host removed: " + host);

	return host;
});
