/**
 * Returns the union of a particular project constraints type and the host tags
 * @param {VRA:Project} project - VMware Cloud Foundation Automation Project
 * @param {string} constraintsType
 *
 * @return {Array/CompositeType(tag:string):tags}
 */
(function (project, constraintsType) {
    var result = new Array();
    if (!project || !project.host) {
        return result;
    }

    hostTags = System.getModule("com.vmware.library.vra.infrastructure.util").getHostTagsAsCompositeType(project.host);

    if(!constraintsType || (constraintsType == 'tags')){
        return hostTags;
    }
    var constraints = System.getModule("com.vmware.library.vra.infrastructure.util").getProjectConstraints(project, constraintsType);
    result = new Array().concat(hostTags, constraints)
    return result;
});
