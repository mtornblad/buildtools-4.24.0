/**
 * Update a set of records from the database, matching some pattern.
 * @param {SQL:Table} table - A table object
 * @param {SQL:ActiveRecord} record - An active record instance
 *
 * @return {number}
 */
(function (table, record) {
	var count = table.updateRecord(record);
	System.log("Updated " + count + " records from " + table.name);
	return count;
});
