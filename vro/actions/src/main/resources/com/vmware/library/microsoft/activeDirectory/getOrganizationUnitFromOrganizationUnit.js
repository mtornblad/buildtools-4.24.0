/**
 * Gets a computer by his name in the given OU or Group (container)
 * @param {AD:OrganizationalUnit} container - Organizationl Unit / Group
 * @param {string} ouName - Name of the computer
 *
 * @return {AD:OrganizationalUnit}
 */
(function (container, ouName) {
	ous = container.organizationalUnits;
	for (var index in ous) {
		if (ous[index].name.toLowerCase() == ouName.toLowerCase()) {
			return ous[index];
		}
	}
	return null;
});
