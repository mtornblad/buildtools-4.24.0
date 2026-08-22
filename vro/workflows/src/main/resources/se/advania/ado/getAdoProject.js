/**
 * Hämtar ett projekt från Azure DevOps för att bland annat få tag på dess interna ID (GUID).
 * @param {REST:RESTHost} adoHost - REST-hosten för Azure DevOps i vRO.
 * @param {string} organization - Namnet på organisationen.
 * @param {string} projectName - Namnet på projektet.
 *
 * @return {Properties}
 */
(function (adoHost, organization, projectName) {
    if (!adoHost || !organization || !projectName) {
        throw "Saknar obligatoriska parametrar: adoHost, organization, projectName.";
    }

    var url = "/" + encodeURIComponent(organization) + "/_apis/projects/" + encodeURIComponent(projectName) + "?api-version=7.1-preview.4";

    var request = adoHost.createRequest("GET", url, null);

    System.log("Hämtar ADO-projekt: '" + projectName + "' i organisation '" + organization + "'.");
    var response = request.execute();

    if (response.statusCode === 200) {
        return JSON.parse(response.contentAsString);
    } else if (response.statusCode === 404) {
        System.log("Projektet '" + projectName + "' hittades inte i ADO.");
        return null;
    } else {
        throw "Misslyckades att hämta ADO-projekt [" + response.statusCode + "]: " + response.contentAsString;
    }
});
