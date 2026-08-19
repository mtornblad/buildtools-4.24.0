/**
 * @param {string} deploymentId
 *
 * @return {Properties}
 */
(function (deploymentId) {
    if(!deploymentId) throw new Error("Missing required input deploymentId");

    var vcfaHost = System.getModule("se.ts.vcfa").getSharedVcfaHost();
    var harborProjects = System.getModule("se.ts.vcfa").listResourceInstances(vcfaHost, "Custom.harbor.v2", null, deploymentId);

    System.debug(JSON.stringify(harborProjects,null,2));

    return harborProjects.reduce( (ps,p) => {
        ps.put(p.properties.projectId, p.properties.projectName);
        return ps;
    }, new Properties());
});
