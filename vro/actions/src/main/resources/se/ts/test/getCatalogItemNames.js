/**
 * @param {VCFA:Host} vcfaHost - Valfri VCFAHost
 *
 * @return {Properties}
 */
(function (vcfaHost) {
    //var host = new VCFAHost();
    var host = vcfaHost ? vcfaHost : System.getModule("se.ts.test").getSharedVcfaHost();

    var client = host.createRestClient();

    var params = {
        page: 0,
        size: 20,
        top: 1
    };
    var query = Object.keys(params).reduce((q,p,i) => {
        if(i>0) q += '?';
        q += q+'='+encodeURI(params[q]);
        return q;
    },"");

    var path = "/catalog/api/items?"+query;
    var request = client.createRequest("GET", path);
    var response = client.get(request);

    if(response.statusCode !== 200) {
        throw new Error("Failed to fetch CataligItems: "+response.contentAsString);
    }

    var result = JSON.parse(response.contentAsString);

    var catalogItems/*: Array<any>*/ = result.content;

    // System.log(JSON.stringify(catalogItems,null,2));

    var names = catalogItems.reduce( (ps,ci) => {
        ps.put(ci.id,ci.name);
        return ps;
        },new Properties());

    System.log(JSON.stringify(names,null,2));

    return names;
});
