/**
 * Lägger till en Kubernetes-resurs till ett befintligt Environment i Azure DevOps.
 * @param {REST:RESTHost} adoHost - REST-hosten för Azure DevOps i vRO.
 * @param {string} organization - Namnet på organisationen.
 * @param {string} project - Namnet på projektet.
 * @param {string} environmentId - ID på det Environment resursen ska läggas till i.
 * @param {string} resourceName - Namnet på resursen.
 * @param {string} namespace - Kubernetes-namespacet som ska kopplas.
 * @param {string} clusterName - Namnet på Kubernetes-klustret.
 * @param {string} serviceEndpointId - ID för Service Connection (Kubernetes) i ADO.
 *
 * @return {Properties}
 */
(function (adoHost, organization, project, environmentId, resourceName, namespace, clusterName, serviceEndpointId) {
    if (!adoHost) throw "Obligatorisk parameter saknas: adoHost";
    if (!organization) throw "Obligatorisk parameter saknas: organization";
    if (!project) throw "Obligatorisk parameter saknas: project";
    if (!environmentId) throw "Obligatorisk parameter saknas: environmentId";
    if (!resourceName) throw "Obligatorisk parameter saknas: resourceName";
    if (!namespace) throw "Obligatorisk parameter saknas: namespace";
    if (!clusterName) throw "Obligatorisk parameter saknas: clusterName";
    if (!serviceEndpointId) throw "Obligatorisk parameter saknas: serviceEndpointId"

    var payload = {
        name: resourceName,
        namespace: namespace,
        clusterName: clusterName,
        serviceEndpointId: serviceEndpointId
    };

    System.log("createAdoRes: " + JSON.stringify(payload));


    var url = "/" + encodeURIComponent(organization) + "/" + encodeURIComponent(project) +
              "/_apis/distributedtask/environments/" + environmentId + "/providers/kubernetes?api-version=6.0-preview.1";
    var request = adoHost.createRequest("POST", url, JSON.stringify(payload));
    request.contentType = "application/json";

    System.log("Lägger till Kubernetes-resurs '" + resourceName + "' i ADO Environment ID: " + environmentId);
    var response = request.execute();

    if (response.statusCode === 200 || response.statusCode === 201) {
        System.log("Kubernetes-resurs tillagd framgångsrikt.");
        return JSON.parse(response.contentAsString);
    } else {
        throw "Misslyckades att lägga till Kubernetes-resurs [" + response.statusCode + "]: " + response.contentAsString;
    }
});
