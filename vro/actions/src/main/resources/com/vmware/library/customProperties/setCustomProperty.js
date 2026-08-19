/**
 * Set a custom property on an object
 * @param {Any} object - Object to which affect the custome property
 * @param {string} key - Custom property key
 * @param {Any} value - Custom property value
 *
 * @return {void}
 */
(function (object, key, value) {
	// Check that a key has been provided
	if ( key.equals("") ) {
		throw "No key for custom property ";
	}

	// Check that the object can have a custom property - it must be a plugin type
	var isPluginType = System.getModule("com.vmware.library.customProperties").isPluginType(object);
	if ( ! isPluginType ) {
		throw "The object type: " + System.getObjectType(object) + " is not a plugin type ";
	}

	Server.setCustomProperty(object, key, value);
});
