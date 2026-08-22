/**
 * Uppdaterar ett befintligt Environment i Azure DevOps.
 * @param {REST:RESTHost} adoHost - REST-hosten för Azure DevOps i vRO.
 * @param {string} organization - Namnet på organisationen.
 * @param {string} project - Namnet på projektet.
 * @param {string} environmentName - Namnet på det Environment som ska uppdateras.
 * @param {string} newName - (Frivillig) Det nya namnet på miljön.
 * @param {string} newDescription - (Frivillig) Den nya beskrivningen för miljön.
 *
 * @return {Properties}
 */
(function (adoHost, organization, project, environmentName, newName, newDescription) {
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
    }

    if (!existingEnv) {
        throw "Kan inte uppdatera. Environment '" + environmentName + "' hittades inte i projekt '" + project + "'.";
    }

    var environmentId = existingEnv.id;

    // Steg 2: Bygg payload med de nya värdena.
    var payload = {};
    var hasUpdate = false;
    if (newName && newName !== "" && newName !== existingEnv.name) {
        payload.name = newName;
        hasUpdate = true;
    }
    if (newDescription !== null && newDescription !== undefined && newDescription !== existingEnv.description) {
        payload.description = newDescription;
        hasUpdate = true;
    }

    if (!hasUpdate) {
        System.log("Inga nya värden angavs för uppdatering. Returnerar befintligt objekt.");
        return existingEnv;
    }

    // Steg 3: Utför PATCH-anropet.
    var url = "/" + encodeURIComponent(organization) + "/" + encodeURIComponent(project) +
              "/_apis/pipelines/environments/" + environmentId + "?api-version=7.0";
    var request = adoHost.createRequest("PATCH", url, JSON.stringify(payload));
    request.contentType = "application/json";

    System.log("Uppdaterar Azure DevOps Environment med ID: " + environmentId);
    var response = request.execute();

    if (response.statusCode === 200) {
        System.log("Environment uppdaterades framgångsrikt.");
        return JSON.parse(response.contentAsString);
    } else {
        throw "Misslyckades att uppdatera Environment [" + response.statusCode + "]: " + response.contentAsString;
    }
});
