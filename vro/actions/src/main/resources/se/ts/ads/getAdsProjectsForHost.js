/**
 * Hämtar ett projekt från Azure DevOps för att bland annat få tag på dess interna ID (GUID).
 * @param {REST:RESTHost} adsHost - ADS REST Host
 *
 * @return {Properties}
 */
(function (adsHost) {

    var organization = "defaultcollection"
    var url = "/" + encodeURIComponent(organization) + "/_apis/projects/?api-version=7.1-preview.4";

    var request = adsHost.createRequest("GET", url, null);

    System.log("Hämtar ADS-projekt i organisation " + organization);
    var response = request.execute();

    if (response.statusCode === 200) {
        var result =  JSON.parse(response.contentAsString);
       // System.log(JSON.stringify(result, null, 2));
        return result.value.reduce((ps,p) => {
        ps.put(p.id,p.name);
        return ps;
    }, new Properties());
    } else if (response.statusCode === 404) {
        System.log("Inga projekt hittades");
        return null;
    } else {
        throw "Misslyckades att hämta ADS-projekt [" + response.statusCode + "]: " + response.contentAsString;
    }
});
