/**
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 * @param {VRA:CloudAccountVsphere} account - vSphere cloud account
 *
 * @return {boolean}
 */
(function (host, account) {
    if(!host || !account){
        return false;
    }
    if("vra-cloud" === host.connectionType && account.dcid){
        return true;
    }
    return false;
});
