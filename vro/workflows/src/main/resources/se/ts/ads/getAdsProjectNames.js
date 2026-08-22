/**
 * @return {Array/string}
 */
(function () {
	var host = System.getModule("se.ts.ads").getAdsRestHost();
	const projects = System.getModule("se.ts.ads").getAdsProjectsForHost(host);
	return projects.keys.map(p => projects.get(p));
});
