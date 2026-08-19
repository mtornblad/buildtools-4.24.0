/**
 * Get the associated cloud account Ids of a   vSphere Cloud Account
 * @param {VRA:CloudAccountNsxT} nsxt - NSX-T cloud account
 * @param {VRA:CloudAccountNsxV} nsxv - NSX-V cloud account
 *
 * @return {Array/string}
 */
(function (nsxt, nsxv) {
    var isSingleAccountAssociated = System.getModule("com.vmware.library.vra.infrastructure.util").validateAssiciatedCloudAccounts(nsxt, nsxv);
    var ids = new Array();
    if (isSingleAccountAssociated) {
        if (!nsxv && !nsxt) {
            var response = new Array();
            return ids;
        }
        if (nsxt && nsxt.id) {
            ids.push(nsxt.id);
        } else if (nsxv && nsxv.id) {
            ids.push(nsxv.id);
        }
    }
    return ids;
});
