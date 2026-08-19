/**
 * Get NSX-V cloud accounts for a given host.
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/VRA:CloudAccountNsxV}
 */
(function (host) {
    var nsxVAccountList = new Array();
    if(!host){
        System.error("Host cannot be null.")
        return nsxVAccountList;
    }

    return VraEntitiesFinder.getNsxVCloudAccounts(host);
});
