/**
 * Checks if all given columns belongs to a same table
 * @param {SQL:Table} table - A table object
 * @param {Array/SQL:Column} columns - A table columns
 *
 * @return {boolean}
 */
(function (table, columns) {
	if (columns == null) {
		return true;
	}
	for (i in columns) {
		if (columns[i].table != table) {
			return false;
		}
	}
	return true;
});
