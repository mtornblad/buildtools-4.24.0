/**
 * Retrieve XML elements for specified namespace from specified REST operation.
 * @param {REST:RESTOperation} operation - Operation to retrieve XML elements
 * @param {string} namespace - Namespace for wich to get XML elements
 *
 * @return {Array/string}
 */
(function (operation, namespace) {
	var result = [];
	//return something if we have put and post
	if ( operation != null && (operation.method == "POST" || operation.method == "PUT")) {
		var list = operation.host.getSchemaElements(namespace);
		for (i in list) {
			result.push(list[i].getName());
		}
	}
	return result;
});
