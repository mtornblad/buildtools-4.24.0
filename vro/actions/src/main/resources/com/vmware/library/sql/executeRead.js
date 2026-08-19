/**
 * Read a set of records from the database matching some pattern.
 * @param {SQL:Table} table - A table object
 * @param {Any} criteria - A collection of name/value pairs that is used to build the search criteria
 * @param {boolean} validateUnique - If true a check for unique record is performed
 *
 * @return {Array/SQL:ActiveRecord}
 */
(function (table, criteria, validateUnique) {
	return table.readRecords(criteria, validateUnique);
});
