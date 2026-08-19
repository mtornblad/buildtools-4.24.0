/**
 * Returns union of tags from project and  host.
 * @param {VRA:Project} project
 *
 * @return {Array/CompositeType(tag:string):tags}
 */
(function (project) {
    if (!project || !project.host) {
        return new Array();
    }

    var projectTags = System.getModule("com.vmware.library.vra.infrastructure.util").getProjectTags(project);
    var hostTags = System.getModule("com.vmware.library.vra.infrastructure.util").getHostTagsAsCompositeType(project.host);
    return (projectTags || []).concat(hostTags || []);
});
