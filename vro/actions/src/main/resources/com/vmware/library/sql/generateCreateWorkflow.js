/**
 * Generates create table record workflow.
 * @param {SQL:Table} table - A table object
 * @param {WorkflowCategory} category - A workflow category
 * @param {boolean} overwriteWorkflow - Pass true to overwrite existing CRUD workflows in the given workflow folder. Otherwise pass false.
 * @param {Array/SQL:Column} readOnlyColumns - An array of columns that should not be included into the create workflow parameters
 *
 * @return {Workflow}
 */
(function (table, category, overwriteWorkflow, readOnlyColumns) {
	var resultWorkflow = SQLDatabaseManager.generateCreateWorkflow(table, category, overwriteWorkflow, readOnlyColumns);
	System.log("CreateRecord workflow for table '" + table.name + "' was created in " + category.path);
	return resultWorkflow;
});
