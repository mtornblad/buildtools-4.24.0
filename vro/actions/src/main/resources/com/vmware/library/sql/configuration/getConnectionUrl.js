/**
 * Returns example connection URL for a particular database type
 * @param {string} existing - Current connection URL
 * @param {string} type - Database type
 *
 * @return {string}
 */
(function (existing, type) {
	return SQLDatabaseManager.getConnectionUrl(existing, type);
});
