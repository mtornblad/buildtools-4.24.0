/**
 * Finds unique table record
 * @param {SQL:Table} table - A table record
 * @param {Array} example - Search criteria example
 *
 * @return {Workflow}
 */
(function (table, example) {
	Server.log(example);
	return table.findUniqueRecord(example);
});
