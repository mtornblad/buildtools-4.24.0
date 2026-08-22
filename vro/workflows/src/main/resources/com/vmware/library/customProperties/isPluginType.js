/**
 * Check if the object type is a plugin type
 * Returns true if object type is a plugin type
 * @param {Any} object - Object from which get the custome property
 *
 * @return {boolean}
 */
(function (object) {
	// Check if this object is a plugin type
	var objType = System.getObjectType(object);
	var pluginTypes = Server.getAllPluginTypes();
	var isPluginType = false;
	if (pluginTypes==null){
		throw "No plugin types found";
	}else{
		for(var i=0; i<pluginTypes.length; i++){
			if (objType == pluginTypes[i]) {
				isPluginType = true;
				break;
			}
		}
	}
	return isPluginType;
});
