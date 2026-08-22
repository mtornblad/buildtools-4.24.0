/**
 * @param {VCFA:Host} vcfaHost
 *
 * @return {Properties}
 */
(function (vcfaHost) {
    if(!vcfaHost) { vcfaHost = System.getModule("se.ts.test").getSharedVcfaHost(); }
    return vcfaHost.projectService.projects.reduce((ps,p) => {
        ps.put(p.id,p.name);
        return ps;
    }, new Properties());
});
