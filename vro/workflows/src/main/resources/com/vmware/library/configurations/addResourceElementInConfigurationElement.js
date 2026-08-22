/**
 * Add a resource element into a configuration element of type "array of resource elements"
 * The resource is added only if it is not already placed into the array.
 * Returns true if the resource is successfully added, otherwise returns false.
 * @param {ResourceElement} resourceElement
 * @param {ConfigurationElement} configurationElement
 * @param {string} configurationElementAttributeName
 *
 * @return {boolean}
 */
(function (resourceElement, configurationElement, configurationElementAttributeName) {


	var attributeValues = configurationElement.getAttributeWithKey(configurationElementAttributeName).value;

	if (attributeValues==null){
		attributeValues = new Array();
	}else{
		for(var i=0; i<attributeValues.length; i++){
			var resource = attributeValues[i];
			if(resource == resourceElement){
				//System.log("The resource element "+ resource.name + " already exists in this array");
				return false;
			}
		}

	}

	attributeValues.push(resourceElement);

	configurationElement.setAttributeWithKey(configurationElementAttributeName,attributeValues);

	return true;
});
