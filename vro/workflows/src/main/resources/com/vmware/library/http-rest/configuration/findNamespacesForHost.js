/**
 * Retrieve XML namespaces available for specified REST operation.
 * @param {REST:RESTOperation} operation - Operation to get namespaces for
 *
 * @return {Array/string}
 */
(function (operation) {
	//return something if only put or post
	if ( operation != null && (operation.method == "POST" || operation.method == "PUT")) {
		return operation.host.getSchemaNamespaces();
	}
	return [];
});
