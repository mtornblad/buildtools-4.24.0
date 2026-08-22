/**
 * @param {AD:OrganizationalUnit} container
 * @param {string} ouName
 *
 * @return {AD:OrganizationalUnit}
 */
(function (container, ouName) {
    container.createOrganizationalUnit(ouName);

    ous = container.organizationalUnits;
    for (var index in ous) {
        if (ous[index].name.toLowerCase() == ouName.toLowerCase()) {
            return ous[index];
        }
    }

    return null;
});
