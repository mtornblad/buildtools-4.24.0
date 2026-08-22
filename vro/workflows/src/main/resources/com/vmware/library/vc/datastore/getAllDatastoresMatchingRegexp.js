/**
 * Return all the datastores matching the given regexp
 * @param {string} regexp
 *
 * @return {Array/VC:Datastore}
 */
(function (regexp) {
	// Get all datastores for all vCenter connections defined for this plugin
	var allDatastores = VcPlugin.getAllDatastores();
	var datastores = new Array();
	// Check if the datastore match the regexp
	for (var i in allDatastores) {
		if (allDatastores[i].name.match(regexp)) {
			datastores.push(allDatastores[i]);
		}
	}	
	return datastores;
});
