/**
 * Return all the actions
 * @return {Array/Action}
 */
(function () {
	var actions = new Array();
	var modules = System.getAllModules();
	for (i in modules){
		var actionDescriptions = modules[i].actionDescriptions;
		for (j in actionDescriptions){
			actions.push(actionDescriptions[j]);
			//System.log("Module :" +modules[i].name +" - Action : " + actionDescriptions[j].returnType);
		}
	}
	return actions;
});
