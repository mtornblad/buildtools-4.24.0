/**
 * @param {SOAP:Operation} operation - SOAP operation
 * @param {number} headerNumber - Number of the header
 *
 * @return {boolean}
 */
(function (operation, headerNumber) {
	return ((operation != null) && (operation.getInHeaders().length >= headerNumber));
});
