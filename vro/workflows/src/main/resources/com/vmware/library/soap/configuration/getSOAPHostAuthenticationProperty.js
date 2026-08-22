/**
 * Gets the specified authentication property for a SOAP host.
 * @param {SOAP:Host} host - SOAP host which authentication property to return
 * @param {number} index - Index of the property within raw authentication properties array
 *
 * @return {string}
 */
(function (host, index) {
	return (host == null) ? "" : host.authentication.getRawAuthProperty(index);
});
