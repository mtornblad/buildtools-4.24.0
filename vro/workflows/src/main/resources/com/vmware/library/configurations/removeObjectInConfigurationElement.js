/**
 * Remove an object from configuration element of type "array of objects"
 * Returns true if object is successfully removed, otherwise returns false.
 * @param {ConfigurationElement} configurationElement
 * @param {string} configurationElementAttributeName
 * @param {Any} element
 *
 * @return {boolean}
 */
(function (configurationElement, configurationElementAttributeName, element) {
	var attributeValues = configurationElement.getAttributeWithKey(configurationElementAttributeName).value;
	if (attributeValues!=null){
		if(element instanceof LdapGroup || element instanceof LdapUser){
			for(var i=0; i<attributeValues.length; i++){
				if(element.dn==attributeValues[i].dn){
					attributeValues.splice(i,1);
					configurationElement.setAttributeWithKey(configurationElementAttributeName,attributeValues);
					return true;
				}
			}
		}else{
			for(var i=0; i<attributeValues.length; i++){
				if(element==attributeValues[i]){
					attributeValues.splice(i,1);
					configurationElement.setAttributeWithKey(configurationElementAttributeName,attributeValues);
					return true;
				}
			}
		}
		
		
	}
	return false;
});
