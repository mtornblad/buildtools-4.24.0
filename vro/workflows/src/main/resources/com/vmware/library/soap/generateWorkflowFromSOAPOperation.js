/**
 * Generates a workflow from a SOAP operation.
 * @param {SOAP:Host} host - SOAP host
 * @param {string} operationName - Name of the operation
 * @param {string} workflowName - Name of the workflow
 * @param {WorkflowCategory} category - Workflow category
 * @param {Properties} options - Advanced generation options.
 *
 * @return {Workflow}
 */
(function (host, operationName, workflowName, category, options) {
	System.log("generating workflow...");
	var w = host.createWorkflow(operationName, workflowName, category, options);
	System.log("workflow successfully generated for host '" + host.name + "' (" + host.id + ") and operation '" + operationName + "'.");
	return w;
});
