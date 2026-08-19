/**
 * Get default NSX manager type
 * @param {VRA:CloudAccountVsphere} vsphereCloudAccount - vSphere cloud account
 * @param {string} nsxManagerId - NSX manager Id
 *
 * @return {string}
 */
(function (vsphereCloudAccount, nsxManagerId) {
    var type = "NSX-T"; // Set NSX-T as the default type
    if (!vsphereCloudAccount || !nsxManagerId) {
        return type;
    }
    var nsxv = null;
    try {
        nsxv = VraEntitiesFinder.getNsxVCloudAccount(vsphereCloudAccount.host, nsxManagerId);
    } catch (err) {
        System.debug("Provided NSX manager Id is not of type NSX-V. Setting default type to NSX-T");
    }
    if (nsxv && nsxv.id) {
        //associated NSX manager is of type NSX-V
        type = "NSX-V";
    }
    return type;
});
