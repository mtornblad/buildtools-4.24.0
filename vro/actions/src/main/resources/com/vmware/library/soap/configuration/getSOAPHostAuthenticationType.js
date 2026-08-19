/**
 * Gets the authentication type for a SOAP host.
 * @param {SOAP:Host} host - SOAP host which authentication type to return
 *
 * @return {string}
 */
(function (host) {
	return (host == null) ? "" : host.authentication.type;
});
