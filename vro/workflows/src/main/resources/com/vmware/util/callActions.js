/**
 * Will call all actions in 'actions' parameter with args 'parameter, additionalParams'.
 * 
 * It is assumed that all callable actions have the same signature and return the modifiable object ('parameter'),
 *  i.e : Any actionToCall(Any parameter, additionalParams[0], additionalParams[1], ...).
 * 
 * @param {Any} parameter - Parameter that will be pass as first argument of all called actions
 * @param {Array/Action} actions - Actions to call
 * @param {Array/Any} additionalParams - Additional parameters to pass in all called actions
 *
 * @return {Any}
 */
(function (parameter, actions, additionalParams) {
	var retParam = parameter;

	if ( actions != null && actions.length > 0 ) {
		for ( var ii=0 ; ii < actions.length ; ii++ ) {
			var params = "";
			if ( additionalParams != null ) {
				for ( var jj=0 ; jj < additionalParams.length ; jj++ ) {
					params += "additionalParams[" + jj + "]";
					if ( jj != additionalParams.length-1 ) {
						params += ", ";
					}
				}
			}
			var methodCall = "System.getModule(\"" + actions[ii].module.name + "\")." + actions[ii].name + "(retParam, " + params + ")";
			retParam = eval( methodCall );
		}
	}
	return retParam;
});
