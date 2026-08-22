/**
 * Adds a Database object to the plug-in's repository.
 * @param {string} name - Database name
 * @param {string} type - Database type
 * @param {string} connectionURL - Connection URL
 * @param {string} username - Username to do the database authentication
 * @param {SecureString} password - User password
 * @param {string} sessionMode - Connection session mode
 *
 * @return {SQL:Database}
 */
(function (name, type, connectionURL, username, password, sessionMode) {
	var database = new SQLDatabase() ;

	database.name = name;
	database.type = type;
	database.connectionURL = connectionURL;
	database.username = username;
	database.password = password;
	database.sessionMode = sessionMode;
	database = SQLDatabaseManager.addDatabase(database);

	System.log("Database object added: " + database);

	return database;
});
