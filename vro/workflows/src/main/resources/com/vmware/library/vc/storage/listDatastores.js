/**
 * Retrieves all datastores of a given virtual center host.
 * @param {VC:HostSystem} host - The Virtual Center Host
 *
 * @return {Array/string}
 */
(function (host) {
	var datastoreNames = [];

	if (host == null) {
		return datastoreNames
	}

	var hostDatastoreSystem = VcPlugin.toManagedObject( host, host.configManager.datastoreSystem );

	for each (var datastore in hostDatastoreSystem.datastore) {
		datastoreNames.push(datastore.name);
	}

	return datastoreNames;
});
