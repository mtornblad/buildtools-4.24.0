/**
 * Gets the tags related to a host using vSphere Cloud Account object as input.
 * @param {VRA:CloudAccountVsphere} vsphereAccount - vSphere cloud account
 *
 * @return {Array/VRA:Tag}
 */
(function (vsphereAccount) {
    var result = new Array();
    if (!vsphereAccount || !vsphereAccount.host) {
        return result;
    }
    return System.getModule("com.vmware.library.vra.infrastructure").getHostTags(vsphereAccount.host);
});
