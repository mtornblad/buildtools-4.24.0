/**
 * Removes a Database object from the plug-in's repository.
 * @param {SQL:Database} database - A database instance
 *
 * @return {SQL:Database}
 */
(function (database) {
	var item = SQLDatabaseManager.removeDatabase(database);

	System.log("Database object removed: " + item);

	return item;
});
