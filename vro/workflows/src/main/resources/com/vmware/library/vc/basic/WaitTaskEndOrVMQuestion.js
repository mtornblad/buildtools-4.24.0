/**
 * Wait for a VC Task to end or for the VM to ask a question.
 * Return the task result or the question asked. 
 * @param {VC:Task} task - Task to Wait for
 * @param {boolean} progress - Log progess while waiting for the task
 * @param {number} pollRate - Polling rate for the task state [seconds]
 * @param {VC:VirtualMachine} vm
 *
 * @return {Any}
 */
(function (task, progress, pollRate, vm) {
	if (task == null) {
		throw "VC Task is null";
	}
	if (vm == null) {
		throw "VM is null";
	}

	var taskEnd = false;
	var error;

	while (task != null) {
		if (task.info == null) {
			throw "VC Task info is null";
		}
		if (task.info.state == null) {
			throw "VC Task state is null";
		}	

		var state = task.info.state.value;
		if (state == "success") {
			break;
		}
		else if (state == "error") {
			if (task.info.error.localizedMessage == null) {
				throw "Task '" + task.info.name + "' has encountered an unknown error";
			}
			else {
				throw "Task '" + task.info.name + "' error: "+task.info.error.localizedMessage;
			}
		}
		else if ((progress) && (state == "running")) {
			if (task.info.progress == null) {
				System.log(task.info.name+" Queued or In Progress...");
			}
			else {
				System.log(task.info.name+" "+task.info.progress+" %");
			}
		}
			// VM question
		if (vm && vm.runtime.question){
			System.log("The VM requires an answer to a question");
			return vm.runtime.question;
		}
		System.sleep(pollRate*1000);
	}

	if (task == null) {
		throw "VIM Task is null";
	}
	else if (progress) {
		System.log(task.info.name+" end");
	}

	// Return the Task Result
	if (task != null && task.info != null && task.info.result != null) {
		return VcPlugin.convertToVimManagedObject(task , task.info.result);
	}
	else {
		return null;
	}
});
