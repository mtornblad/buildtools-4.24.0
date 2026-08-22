/**
 * Returns the default label for a parameter from a SOAP operation.
 * @param {SOAP:Operation} operation - SOAP operation
 * @param {number} parameterNumber - Number of the parameter
 *
 * @return {string}
 */
(function (operation, parameterNumber) {
	if ((operation != null) && (operation.getInParameters().length >= parameterNumber)) {
		return "<" + operation.getInParameters()[parameterNumber - 1].replace("[]", "[0]") + ">";
	} else {
		return "";
	}
});
