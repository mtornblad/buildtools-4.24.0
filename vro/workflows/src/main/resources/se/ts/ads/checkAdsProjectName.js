/**
 * @param {string} organization - ADS Organization
 * @param {string} projectName - Project ID or project name
 *
 * @return {string}
 */
(function (organization, projectName) {
	var host = System.getModule("se.ts.ads").getAdsRestHost();
	var project = System.getModule("se.ts.ads").getAdsProject(host, organization, projectName);
	if(project) return `Projektet ${projectName} finns redan`;
	return null;
});
