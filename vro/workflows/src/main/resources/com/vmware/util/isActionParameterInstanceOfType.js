/**
 * @param {Action} element
 * @param {string} type
 *
 * @return {boolean}
 */
(function (element, type) {
	if(!element)
		return false;
	var params = element.parameters;
	for ( var i in params )  {
			var param = params[i];
			if(param.type == type){
				System.log("same type find-action");
				return true;
			}
	}
	return false;
});
