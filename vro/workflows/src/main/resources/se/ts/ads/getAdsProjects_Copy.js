/**
 * Hämtar ett projekt från Azure DevOps för att bland annat få tag på dess interna ID (GUID).
 * @return {Properties}
 */
(function () {
	// var host = new RESTHost();
	var host = System.getModule("se.ts.ads").getAdsRestHost();
	System.log(host.name);
	var organization = "defaultcollection"
	var url = "/" + encodeURIComponent(organization) + "/_apis/projects/?api-version=7.1-preview.4";
	var request = host.createRequest("GET", url, null);
	System.log("Hämtar ADS-projekt i organisation " + organization);
	var response = request.execute();
	var result = JSON.parse(response.contentAsString);
	System.log(JSON.stringify(result,null,2));
});
