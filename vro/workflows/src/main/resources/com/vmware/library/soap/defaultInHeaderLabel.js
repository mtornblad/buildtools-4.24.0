/**
 * Returns the default label for a parameter from a SOAP operation.
 * @param {SOAP:Operation} operation - SOAP operation
 * @param {number} headerNumber - Number of the header
 *
 * @return {string}
 */
(function (operation, headerNumber) {
	if ((operation != null) && (operation.getInHeaders().length >= headerNumber)) {
		return "<" + operation.getInHeaders()[headerNumber - 1].replace("[]", "[0]") + ">";
	} else {
		return "";
	}
});
