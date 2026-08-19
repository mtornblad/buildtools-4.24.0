/**
 * 
 * 		Set a custom attribute for an object. If the custom attribute does not exist, the action create it
 * @param {Any} managedEntity
 * @param {string} customFieldName
 * @param {string} newCustomFieldValue
 *
 * @return {void}
 */
(function (managedEntity, customFieldName, newCustomFieldValue) {
	var customFieldValue = System.getModule("com.vmware.library.vc.customattribute").getCustomField(managedEntity, customFieldName);

	var vimHost = managedEntity.vimHost;

	var key;
	if (customFieldValue == null) {
		// Custom field does not exist --> create it
		var customFieldDef = vimHost.customFieldsManager.addCustomFieldDef(customFieldName);
		System.sleep(3*1000);
		key = customFieldDef.key;	
	}
	else {
		var customFieldDefs = vimHost.customFieldsManager.field;
		for (var i = 0; i < customFieldDefs.length; i++) {
			if (customFieldDefs[i].name == customFieldName) {
				key = customFieldDefs[i].key;
				break;
			}
		}	
	}

	vimHost.customFieldsManager.setField(managedEntity, key, newCustomFieldValue);

});
