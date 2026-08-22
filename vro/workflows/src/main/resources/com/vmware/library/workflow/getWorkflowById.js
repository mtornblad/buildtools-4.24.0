/**
 * Return the workflow for the given ID.
 * 
 * Throw an exception if the workflow is not found
 * @param {string} workflowId - A valid workfow ID
 *
 * @return {Workflow}
 */
(function (workflowId) {
	var wf = Server.getWorkflowWithId(workflowId);
	if (wf == null) {
		throw "Invalid workflow ID. No workflow found for id " + workflowId;
	}
	return wf;
});
