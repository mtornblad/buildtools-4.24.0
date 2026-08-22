/**
 * @param {VCFA:Host} vcfaHost - Valfri VCFAHost
 * @param {string} projectId
 * @param {string} catalogItemId
 *
 * @return {Properties}
 */
(function (vcfaHost, projectId, catalogItemId) {
    if(!catalogItemId) throw new Error("Missing required input catalogItemId");

    // var host = new VCFAHost();
    var host = vcfaHost ? vcfaHost : System.getModule("se.ts.test").getSharedVcfaHost();

    var client = host.createRestClient();

    var itemRequest = client.createRequest("GET","/catalog/api/items/"+catalogItemId,JSON.stringify({expandProjects: true}));
    var itemResponse = client.get(itemRequest);

    if(itemResponse.statusCode !== 200) {
        throw new Error("CatalogItem "+catalogItemId+" not found: "+itemResponse.contentAsString);
    }

    var catalogItem = JSON.parse(itemResponse.contentAsString);

    System.log(JSON.stringify(catalogItem,null,2));

    return catalogItem;
});
