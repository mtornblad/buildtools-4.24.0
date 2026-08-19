/**
 * @param {VRA:Project} project - VMware Cloud Foundation Automation Project
 *
 * @return {boolean}
 */
(function (project) {
    if(!project){
        return true;
    }
    return project.sharedResources; 
});
