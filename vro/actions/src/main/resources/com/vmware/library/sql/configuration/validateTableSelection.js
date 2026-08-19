/**
 * Checks of a table belongs to given database inventory object
 * @param {SQL:Table} table - A table object
 * @param {SQL:Database} database - A database object
 *
 * @return {boolean}
 */
(function (table, database) {
	return table.database == database;
});
