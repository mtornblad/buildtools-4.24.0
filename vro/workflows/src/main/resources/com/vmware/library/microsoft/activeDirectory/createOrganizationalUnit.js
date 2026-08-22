/**
 * Create an OU in an existing OU
 * @param {string} ouName - The name for the OU
 * @param {AD:OrganizationalUnit} container - Existing OU for the new OU
 *
 * @return {void}
 */
(function (ouName, container) {
	container.createOrganizationalUnit(ouName);
});
