/**
 * @param {VCFA:Host} vcfaHost - Valfri VCFAHost
 * @param {Properties} inputs - Input till Blueprint
 * @param {string} projectId
 * @param {string} deploymentName
 * @param {string} reason
 * @param {string} catalogItemId
 *
 * @return {string}
 */
(function (vcfaHost, inputs, projectId, deploymentName, reason, catalogItemId) {
    if(!catalogItemId) throw new Error("Missing required input catalogItemId");

    var host = new VCFAHost()
    var host = vcfaHost ? vcfaHost : System.getModule("se.ts.test").getSharedVcfaHost()
    var client = host.createRestClient();

    var itemRequest = client.createRequest("GET","/catalog/api/items/"+catalogItemId,JSON.stringify({expandProjects: true}));
    var itemResponse = client.get(itemRequest);

    if(itemResponse.statusCode !== 200) {
        throw new Error("CatalogItem "+catalogItemId+" not found: "+itemResponse.contentAsString);
    }

    var catalogItem = JSON.parse(itemResponse.contentAsString);

    System.log(JSON.stringify(catalogItem,null,2));

    var requestBody = {
        "deploymentName": deploymentName,
        "reason": reason ? reason : "",
        "projectId": projectId,
        "bulkRequestCount": 1,
        "inputs": inputs
    }

    //requestBody["inputs"].put("serverName", serverName);
    System.log(JSON.stringify(requestBody,null,2));

    var path = "/catalog/api/items/" + catalogItemId + "/request";
    var request = client.createRequest("POST", path, JSON.stringify(requestBody));
    var response = client.post(request);

    System.log(`Response ${response.statusMessage} (${response.statusCode})`);

    if(response.statusCode !== 200) {
        throw new Error(`Failed to create deployment: ${response.statusMessage} (${response.statusCode}) ${response.contentAsString}`);
    }

    var result = JSON.parse(response.contentAsString);

    System.log(JSON.stringify(result,null,2));

    return result.deploymentId;
});
