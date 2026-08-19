/**
 * Gets the default name for a workflow from a SOAP operation.
 * @param {SOAP:Operation} operation - SOAP operation
 *
 * @return {string}
 */
(function (operation) {
	return (operation == null) ? "" : "Invoke '" + operation.name + "' from '" + operation.getHost().name + "'";
});
