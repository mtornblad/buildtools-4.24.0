/**
 * Get all table names from database.
 * @param {SQL:Database} database - A database to get table names from
 *
 * @return {Array/string}
 */
(function (database) {
	return database ? database.getAllTableNames() : new Array();
});
