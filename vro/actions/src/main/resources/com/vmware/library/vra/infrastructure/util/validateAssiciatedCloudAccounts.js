/**
 * Verifies if both NSX-T and NSX-V cloud accounts are associated with a vSphere Cloud Account.
 * @param {VRA:CloudAccountNsxT} nsxt - NSX-T cloud account
 * @param {VRA:CloudAccountNsxV} nsxv - NSX-V cloud account
 *
 * @return {boolean}
 */
(function (nsxt, nsxv) {
    if(nsxt && nsxt.id && nsxv && nsxv.id){
        throw "Can not associate both NSX-T and NSX-V. Please select either of them and remove the other."
    }
    return true;
});
