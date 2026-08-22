/**
 * @param {PowerShell:PowerShellCmdlet} cmdlet
 *
 * @return {Array/string}
 */
(function (cmdlet) {
	var result = new Array();
	if(cmdlet){
		var paramSets = cmdlet.getInfo().getParameters();
		var i = 0;
		for (i = 0; i < paramSets.length; i++) {
		  result[i] = paramSets[i].getName();
		}
	}

	return result;
});
