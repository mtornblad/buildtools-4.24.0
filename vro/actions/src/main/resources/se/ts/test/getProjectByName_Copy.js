/**
 * @param {VCFA:Host} vcfaHost
 * @param {string} projectName
 *
 * @return {VCFA:Project}
 */
(function (vcfaHost, projectName) {
    var host = vcfaHost ? vcfaHost : System.getModule("se.ts.test").getSharedVcfaHost();
    var projects = host.projectService.projects.filter(p => p.name === projectName);

    if(projects.length === 0) {
        throw new Error(`No project with name ${projectName} found on host ${host.name}`);
    }

    if(projects.length !== 1) {
        throw new Error(`Found ${projects.length} projects with name ${projectName} on host ${host.name}`);
    }

    return projects[0];
});
