/**
 * Get table names from database, that are not added in inventory.
 * @param {SQL:Database} database - A database object
 *
 * @return {Array/string}
 */
(function (database) {
	return database ? database.getUnmappedTableNames() : new Array();
});
