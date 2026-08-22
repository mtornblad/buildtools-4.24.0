/**
 * Updates the specified Database from the plug-in's repository.
 * @param {SQL:Database} database - A database instance to updated
 * @param {string} name - Database name
 * @param {string} type - Database type
 * @param {string} connectionURL - Connection URL
 * @param {string} username - Username to do the database authentication
 * @param {SecureString} password - User password
 * @param {string} sessionMode - Connection session mode
 *
 * @return {SQL:Database}
 */
(function (database, name, type, connectionURL, username, password, sessionMode) {
	if( database == null ) {
		throw "Database object is required!";
	}

	var item = SQLDatabaseManager.getDatabaseById(database.id);

	if( item == null ) {
		throw "Database object is is not found in inventory!";
	}

	item.name = name;
	item.type = type;
	item.connectionURL = connectionURL;
	item.username = username;
	item.password = password;
	item.sessionMode = sessionMode;

	item = SQLDatabaseManager.updateDatabase(item);

	System.log("Database object updated: " + item);

	return item;
});
