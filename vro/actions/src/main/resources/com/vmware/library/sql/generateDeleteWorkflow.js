/**
 * Generates delete table records workflow
 * @param {SQL:Table} table - A table object
 * @param {WorkflowCategory} category - A workflow category where the generated workflow will be stored
 * @param {boolean} overwriteWorkflow - Pass true to overwrite existing workflow in the given category. Otherwise pass false.
 *
 * @return {Workflow}
 */
(function (table, category, overwriteWorkflow) {
	var resultWorkflow = SQLDatabaseManager.generateDeleteWorkflow(table, category, overwriteWorkflow);
	System.log("CreateRecord workflow for table '" + table.name + "' was created in " + category.path);
	return resultWorkflow;
});
