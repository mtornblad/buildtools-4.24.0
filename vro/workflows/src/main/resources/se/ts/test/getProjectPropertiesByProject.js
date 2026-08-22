/**
 * @param {VCFA:Project} project
 * @param {VCFA:Host} vcfaHost - Optional VCFA Host
 *
 * @return {Properties}
 */
(function (project, vcfaHost) {
	return System.getModule("se.ts.test").getProjectPropertiesById(project.id, vcfaHost);
});
