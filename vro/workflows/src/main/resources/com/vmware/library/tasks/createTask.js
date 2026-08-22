/**
 * Create a Task. Return the newly created task
 * @param {Workflow} workflowToCall
 * @param {Date} date
 * @param {Properties} workflowArguments
 *
 * @return {Task}
 */
(function (workflowToCall, date, workflowArguments) {
	if (date < new Date()) {
		throw "Start date in the past!";
	}

	var task = workflowToCall.schedule(workflowArguments, date);
	return task;
});
