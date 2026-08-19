/**
 * Get NSX-V cloud account by id and vSphere cloud account
 * @param {string} nsxvId - NSX-V Id
 * @param {VRA:CloudAccountVsphere} vsphereCloudAccount - vSphere cloud account
 * @param {string} nsxManagerType - NSX manager type
 *
 * @return {VRA:CloudAccountNsxV}
 */
(function (nsxvId, vsphereCloudAccount, nsxManagerType) {
    if(!vsphereCloudAccount || !vsphereCloudAccount.host || !nsxvId || "NSX-V" != nsxManagerType){
        return null;
    }
    return System.getModule("com.vmware.library.vra.infrastructure").getNsxVCloudAccountById(vsphereCloudAccount.host, nsxvId);
});
