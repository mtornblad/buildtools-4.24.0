/**
 * Get NSX-T cloud accounts for a given host.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:CloudAccountNsxT}
 */
(function (host) {
    var nsxTAccountList = new Array();
    if(!host){
        return nsxTAccountList;
    }

    return VraEntitiesFinder.getNsxTCloudAccounts(host);
});
