/**
 * Get All VMware Cloud Foundation Automation Tag Objects associated with a vSphere Cloud Account.
 * @param {VRA:CloudAccountVsphere} account - vSphere cloud account
 *
 * @return {Array/VRA:Tag}
 */
(function (account) {
    if(!account){
        return new Array();
    }
    var tags = account.tags;
    return tags;
});
