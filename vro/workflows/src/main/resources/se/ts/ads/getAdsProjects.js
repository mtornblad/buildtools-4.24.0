/**
 * Hämtar ett projekt från Azure DevOps för att bland annat få tag på dess interna ID (GUID).
 * @return {Properties}
 */
(function () {
	var host = System.getModule("se.ts.ads").getAdsRestHost();
	return System.getModule("se.ts.ads").getAdsProjectsForHost(host);
});
