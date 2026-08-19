/**
 * Hämtar en specifik Kubernetes-resurs baserat på namn från ett Environment i Azure DevOps.
 * @param {REST:RESTHost} adoHost - REST-hosten för Azure DevOps i vRO.
 * @param {string} organization - Namnet på organisationen.
 * @param {string} project - Namnet på projektet.
 * @param {number} environmentId - ID på det Environment resursen finns i.
 * @param {string} resourceName - Namnet på Kubernetes-resursen.
 *
 * @return {Properties}
 */
(function (adoHost, organization, project, environmentId, resourceName) {
    if (!adoHost || !organization || !project || !environmentId || !resourceName) {
        throw "Saknar obligatoriska parametrar: adoHost, organization, project, environmentId, resourceName.";
    }

    // ADO:s preview-API listar alla resurser under ett provider-namespace. Vi hämtar och filtrerar.
    var url = "/" + encodeURIComponent(organization) + "/" + encodeURIComponent(project) +
              "/_apis/pipelines/environments/" + environmentId + "/providers/kubernetes?api-version=7.0-preview.1";
    var request = adoHost.createRequest("GET", url, null);
    var response = request.execute();

    if (response.statusCode === 200) {
        var result = JSON.parse(response.contentAsString);
        if (result && result.value) {
            for (var i = 0; i < result.value.length; i++) {
                if (result.value[i].name === resourceName) {
                    return result.value[i];
                }
            }
        }
        System.log("Ingen Kubernetes-resurs med namnet '" + resourceName + "' hittades i Environment " + environmentId + ".");
        return null;
    } else {
        throw "Misslyckades att hämta Kubernetes-resurser [" + response.statusCode + "]: " + response.contentAsString;
    }
});
