/**
 * Raderar ett Environment i Azure DevOps.
 * @param {REST:RESTHost} adsHost - REST-hosten för Azure DevOps i vRO.
 * @param {string} organization - Namnet på organisationen.
 * @param {string} project - Namnet på projektet.
 * @param {number} environmentId - Namnet på det Environment som ska raderas.
 *
 * @return {void}
 */
(function (adsHost, organization, project, environmentId) {
    if (!adsHost) throw "Saknar obligatorisk parameter: adsHost";
    if (!organization) throw "Saknar obligatorisk parameter: organization";
    if (!project) throw "Saknar obligatorisk parameter: project";
    if (!environmentId) throw "Saknar obligatorisk parameter: environmentId";

    var url = `/${encodeURIComponent(organization)}/${encodeURIComponent(project)}/_apis/pipelines/environments/${environmentId}?api-version=7.0`;
    var request = adsHost.createRequest("DELETE", url, null);

    System.log("Raderar Azure DevOps Environment '" + environmentName + "' (ID: " + environmentId + ")");
    var response = request.execute();

    if (response.statusCode !== 204) {
        throw "Misslyckades att radera Environment [" + response.statusCode + "]: " + response.contentAsString;
    }

    System.log("Environment raderades framgångsrikt.");
});
