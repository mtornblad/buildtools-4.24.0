/**
 * Gets all cloud zones related to a host by taking Project as input.
 * @param {VRA:Project} project - VMware Cloud Foundation Automation Project
 *
 * @return {Array/VRA:Zone}
 */
(function (project) {
    var result = new Array();
    if(!project || !project.host){
        return result;
    }
    return  System.getModule("com.vmware.library.vra.infrastructure").getHostCloudZones(project.host);
});
