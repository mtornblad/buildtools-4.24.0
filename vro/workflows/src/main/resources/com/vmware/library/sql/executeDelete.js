/**
 * Delete a set of records, matching some pattern from the database.
 * @param {SQL:Table} table - A table object
 * @param {Any} columns - Table columns
 * @param {boolean} validateRecordUniqueness - When true a check for unique record is performed
 *
 * @return {number}
 */
(function (table, columns, validateRecordUniqueness) {
	var count = table.deleteRecords(columns, validateRecordUniqueness);
	System.log("Deleted " + count + " records from " + table.name);
	return count;
});
