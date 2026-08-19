/**
 * Generates update table workflow
 * @param {SQL:Table} table - A table object
 * @param {WorkflowCategory} category - A workflow category object
 * @param {boolean} overwriteWorkflow - Pass true to overwrite the existing workflow in the given workflow category. Otherwise pass false.
 * @param {Array/SQL:Column} readOnlyColumns - An array of columns that should not be included into the update workflow
 *
 * @return {Workflow}
 */
(function (table, category, overwriteWorkflow, readOnlyColumns) {
	var resultWorkflow = SQLDatabaseManager.generateUpdateWorkflow(table, category, overwriteWorkflow, readOnlyColumns);
	System.log("UpdateRecord workflow for table '" + table.name + "' was created in " + category.path);
	return resultWorkflow;
});
