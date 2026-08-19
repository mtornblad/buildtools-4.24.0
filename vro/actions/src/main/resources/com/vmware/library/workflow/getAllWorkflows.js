/**
 * Return all the workflows
 * @return {Array/Workflow}
 */
(function () {
	var workflows = new Array();
	var categories = Server.getAllWorkflowCategories();
	for (i in categories){
		getWorkflowsOfCategory(categories[i]);
	}
	return workflows;


	function getWorkflowsOfCategory(cat) {
		workflows = workflows.concat(cat.workflows);
		var cats = cat.subCategories;
		if (cats != null) {
			for (index in cats) {
				if (cats[index] != null)
					getWorkflowsOfCategory(cats[index]);
			}
		}
	}
});
