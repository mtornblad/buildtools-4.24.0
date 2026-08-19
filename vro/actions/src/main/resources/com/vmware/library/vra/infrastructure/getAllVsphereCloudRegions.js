/**
 * Enumerate vSphere cloud region for given host and vSphere cloud account. 
 * @param {VRA:Host} vraHost - VMware Cloud Foundation Automation Host
 * @param {string} dcId
 * @param {string} hostName
 * @param {string} user
 * @param {SecureString} password
 * @param {boolean} acceptSelfSignedCertificate
 *
 * @return {Array/string}
 */
(function (vraHost, dcId, hostName, user, password, acceptSelfSignedCertificate) {
    if(!vraHost || !hostName || !user || !password || !dcId)
        return new Array();

    var vSphereObj = new VraCloudAccountVsphereSpecification;
    vSphereObj.dcid = dcId
    vSphereObj.hostName = hostName
    vSphereObj.username = user
    vSphereObj.password = password
    vSphereObj.acceptSelfSignedCertificate=acceptSelfSignedCertificate

    var vSphereCloudAccountRegions = VraEntitiesFinder.getVsphereCloudAccountRegions(vraHost, vSphereObj);

    var vsphereCloudAccountExternalRegionIds = [];
    if(vSphereCloudAccountRegions && vSphereCloudAccountRegions.externalRegions) {
        for (var key in vSphereCloudAccountRegions.externalRegions) {
            vsphereCloudAccountExternalRegionIds[key] = vSphereCloudAccountRegions.externalRegions[key].externalRegionId + "," + vSphereCloudAccountRegions.externalRegions[key].name;
        }
        return vsphereCloudAccountExternalRegionIds;
    }

    else
        return null;
});
