/**
 * Get value of a project string type field.
 * @param {VRA:Project} project - VMware Cloud Foundation Automation Project
 * @param {string} field
 *
 * @return {string}
 */
(function (project, field) {
    var result;
    if (!project) {
        return "";
    }

    switch (field) {
        case "id":
            result = project.id;
            break;
        case "name":
            result = project.name;
            break;
        case "description":
            result = project.description;
            break;
        case "operationTimeout":
            result = System.getModule("com.vmware.library.vra.infrastructure.util").getProjectRequestTimeout(project.operationTimeout);
            break;
        case "machineNamingTemplate":
            result = project.machineNamingTemplate;
            break;
        case "placementPolicy":
            result = project.placementPolicy;
            break;

    }

    return result;
});
