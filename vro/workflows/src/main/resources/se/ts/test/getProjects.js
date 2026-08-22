/**
 * @param {VCFA:Host} vcfaHost
 *
 * @return {Array/VCFA:Project}
 */
(function (vcfaHost) {
	if(!vcfaHost) { vcfaHost = System.getModule("se.ts.test").getSharedVcfaHost(); }
	return vcfaHost.projectService.projects;
});
