/**
 * Add any object into a configuration element of type "array of objects".
 * Returns true if object is successfully added.
 * Returns false if object already exists in the array.
 * @param {ConfigurationElement} configurationElement
 * @param {string} configurationElementAttributeName
 * @param {Any} element
 *
 * @return {boolean}
 */
(function (configurationElement, configurationElementAttributeName, element) {
	var attributeValues = configurationElement.getAttributeWithKey(configurationElementAttributeName).value;

	if (attributeValues==null){
		System.log('null');
		attributeValues = new Array();
	}else{
		for(var i=0; i<attributeValues.length; i++){
			if(element==attributeValues[i]){
				//System.log("Element "+ element.name + " already exists in this array");
				return false;
			}
			/*
			else {
				System.log('element id ' + element.id);
				System.log('value	id ' + attributeValues[i].id);
			}
			*/
		}
	}

	//System.log('push');
	attributeValues.push(element);

	configurationElement.setAttributeWithKey(configurationElementAttributeName,attributeValues);

	return true;
});
