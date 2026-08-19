/**
 * Hämtar en specifik Deployment från Aria Automation (VCFA) via REST API.
 * @param {VCFA:Host} vcfaHost - Host-objektet för VCFA.
 * @param {string} deploymentId - ID på den Deployment som ska hämtas.
 *
 * @return {CompositeType(blueprint:Properties,blueprintId:string,blueprintVersion:string,catalog:Properties,catalogItemId:string,catalogItemVersion:string,createdAt:string,createdBy:string,creator:Properties,deleted:boolean,description:string,expense:Properties,iconId:string,id:string,inprogressRequests:Properties,inputs:Properties,lastRequest:Properties,lastUpdatedAt:string,lastUpdatedBy:string,lastUpdater:Properties,leaseExpireAt:string,leaseGracePeriodDays:number,name:string,orgId:string,outputs:Properties,ownedBy:string,owner:Properties,ownerType:string,project:Properties,projectId:string,resources:Array/Properties,status:string):VcfaDeployment}
 */
(function (vcfaHost, deploymentId) {
    if (!vcfaHost || !deploymentId) {
        throw "Saknar obligatoriska parametrar: vcfaHost och deploymentId krävs.";
    }

    var restClient = vcfaHost.createRestClient();
    var url = "/deployment/api/deployments/" + encodeURIComponent(deploymentId);

    var request = restClient.createRequest("GET", url, null);

    System.log("Hämtar VCFA Deployment med ID: " + deploymentId);
    var response = restClient.execute(request);

    if (response.statusCode === 200) {
        System.log("✅ Deployment hämtades framgångsrikt.");
        var deploymentJson = JSON.parse(response.contentAsString);
        
        var result = new Properties();
        for (var key in deploymentJson) {
            if (deploymentJson.hasOwnProperty(key)) {
                var val = deploymentJson[key];
                // Konvertera alla inbäddade JSON-objekt (som inte är arrayer) till Properties
                if (val !== null && typeof val === "object" && Object.prototype.toString.call(val) !== '[object Array]') {
                    var childProp = new Properties();
                    for (var k in val) {
                        if (val.hasOwnProperty(k)) childProp.put(k, val[k]);
                    }
                    result.put(key, childProp);
                } else {
                    result.put(key, val);
                }
            }
        }
        return result;
    } else if (response.statusCode === 404) {
        System.log("ℹ️ Deployment med ID '" + deploymentId + "' hittades inte (404).");
        return null;
    } else {
        throw "Misslyckades att hämta Deployment [" + response.statusCode + "]: " + response.contentAsString;
    }
});
