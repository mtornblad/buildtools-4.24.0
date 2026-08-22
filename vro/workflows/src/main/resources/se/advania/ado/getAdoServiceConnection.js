/**
 * Hämtar en Service Connection från Azure DevOps.
 * @param {REST:RESTHost} adoHost - REST-hosten för Azure DevOps i vRO.
 * @param {string} organization - Namnet på organisationen.
 * @param {string} project - Namnet på projektet.
 * @param {string} connectionName - Namnet på den Service Connection som ska hämtas.
 *
 * @return {Properties}
 */
(function (adoHost, organization, project, connectionName) {
    if (!adoHost || !organization || !project || !connectionName) {
        throw "Saknar obligatoriska parametrar: adoHost, organization, project, connectionName.";
    }

    var url = "/" + encodeURIComponent(organization) + "/" + encodeURIComponent(project) +
              "/_apis/serviceendpoint/endpoints?endpointNames=" + encodeURIComponent(connectionName) + "&api-version=7.1-preview.4";

    var request = adoHost.createRequest("GET", url, null);

    var response = request.execute();

    if (response.statusCode === 200) {
        var result = JSON.parse(response.contentAsString);
        if (result && result.value && result.value.length > 0) {
            return result.value[0];
        }
        System.log("Hittade ingen Service Connection med namnet '" + connectionName + "'.");
        return null;
    } else {
        throw "Misslyckades att hämta Service Connection [" + response.statusCode + "]: " + response.contentAsString;
    }
});
