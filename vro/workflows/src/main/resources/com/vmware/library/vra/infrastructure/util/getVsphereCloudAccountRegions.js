/**
 * @param {VRA:CloudAccountVsphere} account - vSphere cloud account
 *
 * @return {Array/string}
 */
(function (account) {
     var tagsList = new Array();
    if(!account){
        System.error("Cloud Account Vsphere field cannot be null.")
        return tagsList;
    }
    var regions = account.enabledRegionIds
    return  regions;
});
