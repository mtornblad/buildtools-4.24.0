/**
 * Return true if should display XML schema selectors for operation input. Used in REST plug-in workflow presentations.
 * @param {REST:RESTOperation} operation - REST operation to check for schemas
 *
 * @return {boolean}
 */
(function (operation) {
	if ( operation != null && (operation.method == "POST" || operation.method == "PUT")) {
		var namespaces = operation.host.getSchemaNamespaces();
		if ( namespaces != null ) {
			if ( namespaces.length > 1 ) {
				return true;
			} else if (namespaces.length > 0 ) {
				var elements = operation.host.getSchemaElements(namespaces[0]);
				return elements != null && elements.length > 0;
			}
		}
	}
	return false;
});
