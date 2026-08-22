/**
 * Remove a resource element within a configuration element of type "array of resource elements"
 * Returns true if the resource is successfully removed, otherwise returns false.
 * 
 * @param {ResourceElement} resourceElement
 * @param {ConfigurationElement} configurationElement
 * @param {string} configurationElementAttributeName
 *
 * @return {boolean}
 */
(function (resourceElement, configurationElement, configurationElementAttributeName) {


	var attributeValues = configurationElement.getAttributeWithKey(configurationElementAttributeName).value;

	if (attributeValues!=null){
		for(var i=0; i<attributeValues.length; i++){
			var resource = attributeValues[i];
			if(resource == resourceElement){
				attributeValues.splice(i,1);
				configurationElement.setAttributeWithKey(configurationElementAttributeName,attributeValues);
				return true;
			}
		}
	}
	return false;
});
