/**
 * Returns whether a parameter from a SOAP operation must be shown or not.
 * @param {SOAP:Operation} operation - SOAP operation
 * @param {number} parameterNumber - Number of the parameter
 *
 * @return {boolean}
 */
(function (operation, parameterNumber) {
	return ((operation != null) && (operation.getInParameters().length >= parameterNumber));
});
