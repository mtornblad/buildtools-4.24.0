/**
 * @param {Workflow} element
 * @param {string} type
 *
 * @return {boolean}
 */
(function (element, type) {
	System.log("debut workflow");
	var params = element.inParameters;
	for ( var i in params )  {
			var param = params[i];
			if(param.type == type){
				System.log("same type find - workflow");
				return true;
			}
	}
	return false;
});
