/**
 * Get NSX-T cloud account by id and vSphere cloud account
 * @param {string} nsxtId - NSX-T Id
 * @param {VRA:CloudAccountVsphere} vsphereCloudAccount - VMware Cloud Foundation Automation vSphere cloud account
 * @param {string} nsxManagerType - NSX manager type
 *
 * @return {VRA:CloudAccountNsxT}
 */
(function (nsxtId, vsphereCloudAccount, nsxManagerType) {
    if (!vsphereCloudAccount || !vsphereCloudAccount.host || !nsxtId || "NSX-T" != nsxManagerType) {
        return null;
    }
    return System.getModule("com.vmware.library.vra.infrastructure").getNsxTCloudAccountById(vsphereCloudAccount.host, nsxtId);
});
