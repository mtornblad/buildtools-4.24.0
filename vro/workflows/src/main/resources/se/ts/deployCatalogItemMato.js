/**
 * @param {VCFA:Host} vcfaHost
 * @param {string} catalogItemId
 * @param {string} deploymentName
 * @param {Properties} requestInputs
 * @param {number} maxRetries
 * @param {number} sleepTimeMs
 * @param {string} projectId
 *
 * @return {Properties}
 */
(function (vcfaHost, catalogItemId, deploymentName, requestInputs, maxRetries, sleepTimeMs, projectId) {
    /**
     * Skickar en request för ett Catalog Item och väntar tills det är färdigbyggt.
     *
     * @param {VCFA:Host} vcfaHost
     * @param {string} catalogItemId
     * @param {VCFA:Project} project
     * @param {string} deploymentName
     * @param {Properties} requestInputs
     * @param {number} maxRetries - (Optional) Max antal försök. Standard: 120 (motsvarar 20 min med 10s väntan)
     * @param {number} sleepTimeMs - (Optional) Väntetid per försök. Standard: 10000 (10 sekunder)
     * @returns {Properties}
     */

    // Sätt standardvärden om polling-inputs saknas
    maxRetries = (typeof maxRetries !== "undefined" && maxRetries !== null) ? maxRetries : 120;
    sleepTimeMs = (typeof sleepTimeMs !== "undefined" && sleepTimeMs !== null) ? sleepTimeMs : 10000;

    // 1. Validera inputs
    if (!vcfaHost) throw "Input saknas: vcfaHost";
    if (!catalogItemId) throw "Input saknas: catalogItemId";
    if (!projectId) throw "Input saknas: project";
    if (!deploymentName) throw "Input saknas: deploymentName";

    var restClient = vcfaHost.createRestClient();

    // 3. Bygg API-payload för beställningen
    var requestBody = {
        "deploymentName": deploymentName,
        "reason": "Beställd via vRO Automation",
        "projectId": projectId,
        "bulkRequestCount": 1,
        "inputs": requestInputs
    };

    System.log("Skickar request för Catalog Item: " + catalogItemId);
    System.log(JSON.stringify(requestBody));
    var url = "/catalog/api/items/" + catalogItemId + "/request";
    var restRequest = restClient.createRequest("POST", url, JSON.stringify(requestBody));
    restRequest.setHeader("Content-Type", "application/json");

    var response = restClient.execute(restRequest);

    // 4. Hantera svaret från beställningen och hämta Deployment ID
    var deploymentId = null;
    if (response.statusCode >= 200 && response.statusCode < 300) {
        System.log("Beställning inskickad! Letar efter Deployment ID...");
        var responseData = JSON.parse(response.contentAsString);
        
        if (responseData.length > 0 && responseData[0].deploymentId) {
            deploymentId = responseData[0].deploymentId;
        } else if (responseData.deploymentId) {
            deploymentId = responseData.deploymentId;
        }
    } else {
        throw "Beställning misslyckades (" + response.statusCode + "): " + response.contentAsString;
    }

    if (!deploymentId) {
        throw "Fick en 200 OK på beställningen, men kunde inte hitta ett 'deploymentId' i API-svaret.";
    }

    System.log("Deployment ID: " + deploymentId);
    System.log("Väntar på att Aria Automation ska bygga klart maskinen/resursen...");

    // 5. POLLING LOOP: Vänta på att statusen blir CREATE_SUCCESSFUL
    var deploymentUrl = "/deployment/api/deployments/" + deploymentId;
    var isDone = false;
    var finalStatus = "";

    for (var i = 0; i < maxRetries; i++) {
        System.sleep(sleepTimeMs);
        
        var statusReq = restClient.createRequest("GET", deploymentUrl, null);
        var statusRes = restClient.execute(statusReq);
        
        if (statusRes.statusCode === 200) {
            var depData = JSON.parse(statusRes.contentAsString);
            finalStatus = depData.status; // T.ex. CREATE_INPROGRESS, CREATE_SUCCESSFUL, CREATE_FAILED
            
            System.log("   -> Status: " + finalStatus + " (Försök " + (i+1) + "/" + maxRetries + ")");
            
            if (finalStatus === "CREATE_SUCCESSFUL" || finalStatus === "UPDATE_SUCCESSFUL") {
                System.log("Deployment är färdigbyggd och redo!");
                isDone = true;
                break;
            } else if (finalStatus === "CREATE_FAILED" || finalStatus === "UPDATE_FAILED") {
                System.error("Deployment misslyckades i Aria Automation.");
                isDone = true;
                break; // Vi avbryter loopen men kastar felet strax nedanför
            }
        } else {
            System.warn("Oväntat svar vid statuskoll (" + statusRes.statusCode + "). Försöker igen...");
        }
    }

    // 6. Felhantering efter loopen
    if (!isDone) {
        throw "TIMEOUT: Deployment '" + deploymentName + "' blev inte klar inom den utsatta tiden (" + (maxRetries * sleepTimeMs / 1000) + " sekunder).";
    }
    if (finalStatus !== "CREATE_SUCCESSFUL" && finalStatus !== "UPDATE_SUCCESSFUL") {
        throw "Deployment-processen avbröts eller misslyckades med status: " + finalStatus;
    }

    // 7. Returvärde
    var resultProps = new Properties();
    resultProps.put("deploymentId", deploymentId);
    resultProps.put("status", finalStatus);
    resultProps.put("deploymentName", deploymentName);

    System.log("Skriptet avslutades framgångsrikt.");
    return resultProps;
});
