/**
 * Hämtar ett specifikt Environment från Azure DevOps via REST API.
 * @param {REST:RESTHost} adoHost - REST-hosten för Azure DevOps i vRO.
 * @param {string} organization - Namnet på organisationen.
 * @param {string} project - Namnet på projektet.
 * @param {string} environmentName - Namnet på det Environment som ska hämtas.
 *
 * @return {Properties}
 */
(function (adoHost, organization, project, environmentName) {
    if (!adoHost) throw "Saknar obligatoriska parameter: adoHost";
    if (!organization) throw "Saknar obligatoriska parameter: organization.";
    if (!project) throw "Saknar obligatoriska parameter: project";
    if (!environmentName) throw "Saknar obligatoriska parameter: environmentName";

    var url = "/" + encodeURIComponent(organization) + "/" + encodeURIComponent(project) +
              "/_apis/pipelines/environments?name=" + encodeURIComponent(environmentName) + "&api-version=7.0";

    var request = adoHost.createRequest("GET", url, null);

    System.log("Hämtar Azure DevOps Environment: '" + environmentName + "' från projekt '" + project + "'.");
    var response = request.execute();

    if (response.statusCode === 200) {
        var result = JSON.parse(response.contentAsString);
        if (result && result.value && result.value.length > 0) {
            System.log("Hittade Environment med ID: " + result.value[0].id);
            return result.value[0];
        } else {
            System.log("Inget Environment med namnet '" + environmentName + "' hittades.");
            return null;
        }
    } else {
        throw "Misslyckades att hämta Environment [" + response.statusCode + "]: " + response.contentAsString;
    }
});
