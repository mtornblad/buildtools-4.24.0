/**
 * Skapar ett Service Connection av typen Kubernetes i Azure DevOps med hjälp av ett Service Account.
 * @param {REST:RESTHost} adoHost - REST-hosten för Azure DevOps i vRO.
 * @param {string} organization - Namnet på organisationen.
 * @param {string} project - Namnet på projektet.
 * @param {string} projectId - ID på projektet (GUID) som returneras av t.ex. getAdoProject.
 * @param {string} connectionName - Namnet på din Service Connection.
 * @param {string} clusterUrl - URL till Kubernetes API-server (t.ex. https://10.0.0.1:6443).
 * @param {string} serviceAccountToken - Token för Kubernetes Service Account.
 * @param {string} serviceAccountCertificate - Certifikat för Kubernetes Service Account
 *
 * @return {Properties}
 */
(function (adoHost, organization, project, projectId, connectionName, clusterUrl, serviceAccountToken, serviceAccountCertificate) {
    if (!adoHost || !organization || !project || !projectId || !connectionName || !clusterUrl || !serviceAccountToken) {
        throw "Saknar obligatoriska parametrar: adoHost, organization, project, projectId, connectionName, clusterUrl, serviceAccountToken.";
    }

    var url = "/" + encodeURIComponent(organization) + "/" + encodeURIComponent(project) +
              "/_apis/serviceendpoint/endpoints?api-version=6.0-preview.4";


    var payload = {
        name: connectionName,
        type: "kubernetes",
        url: clusterUrl,
        data: {
            authorizationType: "ServiceAccount",
            acceptUntrustedCerts: "true"
        },
        authorization: {
            scheme: "Token",
            parameters: {
                apitoken: serviceAccountToken,
                serviceAccountCertificate: serviceAccountCertificate
            }
        },
        isReady: true,
        serviceEndpointProjectReferences: [{
            name: connectionName,
            description: "", 
            projectReference: { id: projectId, name: project }
        }]
    };


    var request = adoHost.createRequest("POST", url, JSON.stringify(payload));
    request.contentType = "application/json";

    System.log("Skapar Kubernetes Service Connection '" + connectionName + "' i ADO-projekt '" + project + "' med Service Account.");
    var response = request.execute();

    if (response.statusCode === 200 || response.statusCode === 201) {
        System.log("Service Connection skapades framgångsrikt.");
        return JSON.parse(response.contentAsString);
    } else {
        throw "Misslyckades att skapa Service Connection [" + response.statusCode + "]: " + response.contentAsString;
    }
});
