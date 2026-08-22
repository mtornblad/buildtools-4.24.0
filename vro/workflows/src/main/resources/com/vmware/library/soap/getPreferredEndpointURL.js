/**
 * Returns endpoint address used for sending and receiving SOAP messages.
 * @param {SOAP:Host} host - SOAP host
 *
 * @return {string}
 */
(function (host) {
	if (host == null) {
		return "";
	}

	return host.preferredEndpointURL;
});
