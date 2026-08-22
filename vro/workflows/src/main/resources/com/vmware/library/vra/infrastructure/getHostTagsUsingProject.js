/**
 * Gets the tags related to a host using Project object as input.
 * @param {VRA:Project} project - VMware Cloud Foundation Automation Project
 *
 * @return {Array/CompositeType(tag:string):tags}
 */
(function (project) {
    var result = new Array();
    if (!project || !project.host) {
        return result;
    }
    return System.getModule("com.vmware.library.vra.infrastructure").getHostTags(project.host);
});
