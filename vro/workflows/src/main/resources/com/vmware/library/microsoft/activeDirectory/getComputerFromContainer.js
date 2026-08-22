/**
 * Get a computer by its name in the given OU or Group (container)
 * @param {Any} container - Organizational Unit / Group
 * @param {string} computerName - Name of the computer
 *
 * @return {AD:ComputerAD}
 */
(function (container, computerName) {
	computers = container.computers;
	for (var index in computers) {
		if (computers[index].name.toLowerCase() == computerName.toLowerCase()) {
			return computers[index];
		}
	}
	return null;
});
