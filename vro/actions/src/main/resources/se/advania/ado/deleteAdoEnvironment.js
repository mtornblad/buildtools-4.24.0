/**
 * Raderar ett Environment i Azure DevOps.
 * @param {REST:RESTHost} adoHost - REST-hosten för Azure DevOps i vRO.
 * @param {string} organization - Namnet på organisationen.
 * @param {string} project - Namnet på projektet.
 * @param {string} environmentName - Namnet på det Environment som ska raderas.
 *
 * @return {boolean}
 */
(function (adoHost, organization, project, environmentName) {
    if (!adoHost || !organization || !project || !environmentName) {
        throw "Saknar obligatoriska parametrar: adoHost, organization, project, environmentName.";
    }

    // Steg 1: Hämta befintligt environment för att få dess ID.
    var getUrl = "/" + encodeURIComponent(organization) + "/" + encodeURIComponent(project) +
                 "/_apis/pipelines/environments?name=" + encodeURIComponent(environmentName) + "&api-version=7.0";
    var getRequest = adoHost.createRequest("GET", getUrl, null);
    var getResponse = getRequest.execute();
    var existingEnv = null;

    if (getResponse.statusCode === 200) {
        var result = JSON.parse(getResponse.contentAsString);
        if (result && result.value && result.value.length > 0) {
            existingEnv = result.value[0];
        }
    } else {
        throw "Misslyckades att söka efter Environment före radering [" + getResponse.statusCode + "]: " + getResponse.contentAsString;
    }

    if (!existingEnv) {
        System.log("Environment '" + environmentName + "' hittades inte. Anser radering som lyckad (idempotens).");
        return true;
    }

    var environmentId = existingEnv.id;

    // Steg 2: Utför DELETE-anropet.
    var url = "/" + encodeURIComponent(organization) + "/" + encodeURIComponent(project) +
              "/_apis/pipelines/environments/" + environmentId + "?api-version=7.0";
    var request = adoHost.createRequest("DELETE", url, null);

    System.log("Raderar Azure DevOps Environment '" + environmentName + "' (ID: " + environmentId + ")");
    var response = request.execute();

    if (response.statusCode === 204) {
        System.log("Environment raderades framgångsrikt.");
        return true;
    } else {
        throw "Misslyckades att radera Environment [" + response.statusCode + "]: " + response.contentAsString;
    }
});
