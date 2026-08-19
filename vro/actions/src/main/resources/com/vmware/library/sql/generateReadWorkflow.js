/**
 * Generates read table record workflow
 * @param {SQL:Table} table - A table object
 * @param {WorkflowCategory} category - A workflow category object
 * @param {boolean} overwriteWorkflow - Pass true to overwrite the existing read workflow. Otherwise pass false.
 *
 * @return {Workflow}
 */
(function (table, category, overwriteWorkflow) {
	var resultWorkflow = SQLDatabaseManager.generateReadWorkflow(table,category, overwriteWorkflow);
	System.log("ReadRecord workflow for table '" + table.name + "' was created in " + category.path);
	return resultWorkflow;
});
