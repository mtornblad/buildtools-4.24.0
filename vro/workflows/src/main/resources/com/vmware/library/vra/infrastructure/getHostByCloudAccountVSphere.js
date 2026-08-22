/**
 * Get Host for a given CloudAccountVsphere.
 * @param {VRA:CloudAccountVsphere} cloudAccountVSphere - vSphere cloud account
 *
 * @return {VRA:Host}
 */
(function (cloudAccountVSphere) {
    if(cloudAccountVSphere && cloudAccountVSphere.host){
        return cloudAccountVSphere.host;
    }
    return null;
});
