/**
 * Tar bort ett befintligt Service Connection i Azure DevOps.
 * @param {REST:RESTHost} adoHost - REST-hosten för Azure DevOps i vRO.
 * @param {string} organization - Namnet på organisationen.
 * @param {string} project - Namnet på projektet.
 * @param {string} endpointId - ID på det Service Connection som ska raderas.
 *
 * @return {boolean}
 */
(function (adoHost, organization, project, endpointId) {
    if (!adoHost || !organization || !project || !endpointId) {
        throw "Saknar obligatoriska parametrar: adoHost, organization, project, endpointId.";
    }

    // ADO kräver att projektets ID (eller ibland namn) inkluderas som query param vid delete
    var url = "/" + encodeURIComponent(organization) + "/_apis/serviceendpoint/endpoints/" + 
              encodeURIComponent(endpointId) + "?projectIds=" + encodeURIComponent(project) + "&api-version=7.1-preview.4";

    var request = adoHost.createRequest("DELETE", url, null);

    System.log("Raderar Service Connection ID: " + endpointId);
    var response = request.execute();

    if (response.statusCode === 200 || response.statusCode === 204) {
        System.log("Service Connection raderades framgångsrikt.");
        return true;
    } else {
        throw "Misslyckades att radera Service Connection [" + response.statusCode + "]: " + response.contentAsString;
    }
});
