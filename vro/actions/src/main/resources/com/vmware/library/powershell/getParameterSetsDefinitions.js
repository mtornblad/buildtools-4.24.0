/**
 * @param {PowerShell:PowerShellCmdlet} cmdlet
 * @param {string} paramsetName
 *
 * @return {string}
 */
(function (cmdlet, paramsetName) {
	if(!cmdlet){
		return null;
	}
	var paramSets = cmdlet.getInfo().getParameters();
	var i = 0;
	for (i = 0; i < paramSets.length; i++) {
		if (paramsetName == paramSets[i].getName())
		{
			return paramSets[i].getDefinition();
		}
	}

	return "";
});
