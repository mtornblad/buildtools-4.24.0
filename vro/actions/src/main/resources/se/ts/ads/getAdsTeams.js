/**
 * @return {Properties}
 */
(function () {
    var host = System.getModule("se.ts.ads").getAdsRestHost();
    var organization = "defaultcollection";
    var url = `/${organization}/_apis/teams?api-version=7.1-preview.3`
    var request = host.createRequest("GET", url, null);
    System.log("Hämtar ADS-team i organisation " + organization);
    var response = request.execute();

    if(response.statusCode !== 200) {
        var msg = `Felkod vid hämtning av ADS team: ${response.statusCode}`;
        System.error(msg);
        throw new Error(msg);
    }

    var result = JSON.parse(response.contentAsString);

    return result.value.reduce((ps,t) => {
        ps.put(t.id,t.name);
        return ps;
    } ,new Properties());
});
