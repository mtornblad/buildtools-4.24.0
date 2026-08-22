/**
 * Tar bort en Kubernetes-resurs från ett Environment i Azure DevOps.
 * @param {REST:RESTHost} adoHost - REST-hosten för Azure DevOps i vRO.
 * @param {string} organization - Namnet på organisationen.
 * @param {string} project - Namnet på projektet.
 * @param {number} environmentId - ID på Environmentet.
 * @param {number} resourceId - ID på själva Kubernetes-resursen (kan hämtas via getAdoEnvironmentKubernetesResource).
 *
 * @return {boolean}
 */
(function (adoHost, organization, project, environmentId, resourceId) {
    if (!adoHost || !organization || !project || !environmentId || !resourceId) {
        throw "Saknar obligatoriska parametrar: adoHost, organization, project, environmentId, resourceId.";
    }

    var url = "/" + encodeURIComponent(organization) + "/" + encodeURIComponent(project) +
              "/_apis/pipelines/environments/" + environmentId + "/providers/kubernetes/" + resourceId + "?api-version=7.0-preview.1";
    var request = adoHost.createRequest("DELETE", url, null);

    System.log("Tar bort Kubernetes-resurs ID: " + resourceId + " från Environment ID: " + environmentId);
    var response = request.execute();

    if (response.statusCode === 200 || response.statusCode === 204) {
        System.log("Kubernetes-resurs raderades framgångsrikt.");
        return true;
    } else {
        throw "Misslyckades att radera Kubernetes-resurs [" + response.statusCode + "]: " + response.contentAsString;
    }
});
