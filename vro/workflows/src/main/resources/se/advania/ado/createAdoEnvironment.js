/**
 * Skapar ett Environment i Azure DevOps via REST API.
 * @param {REST:RESTHost} adoHost - REST-hosten för Azure DevOps i vRO.
 * @param {string} organization - Namnet på organisationen.
 * @param {string} project - Namnet på projektet.
 * @param {string} environmentName - Namnet på det Environment som ska skapas.
 * @param {string} description - (Frivillig) Beskrivning av miljön.
 *
 * @return {Properties}
 */
(function (adoHost, organization, project, environmentName, description) {
    if (!adoHost || !organization || !project || !environmentName) {
        throw "Saknar obligatoriska parametrar: adoHost, organization, project, environmentName.";
    }

    var url = "/" + encodeURIComponent(organization) + "/" + encodeURIComponent(project) +
              "/_apis/distributedtask/environments?api-version=6.0-preview.1";

    var payload = {
        "name": environmentName,
        "description": description || ""
    };

    System.log("createAdoEnvPayload: " + JSON.stringify(payload));
    System.log("createAdoEnvUrl: " + url);

    var request = adoHost.createRequest("POST", url, JSON.stringify(payload));
    request.contentType = "application/json";

    System.log("Skapar Azure DevOps Environment: '" + environmentName + "' i projekt '" + project + "'.");
    var response = request.execute();

    if (response.statusCode === 200 || response.statusCode === 201) {
        System.log("Environment skapades framgångsrikt.");
        System.log("createAdoEnvResponse: " + response.contentAsString);
        return JSON.parse(response.contentAsString);
    } else if (response.statusCode === 409) {
        System.log("Environment '" + environmentName + "' existerar redan (409). Anser det som lyckat.");
        // För att vara fullständigt idempotent kan man här lägga till logik för att hämta och returnera det befintliga objektet.
        // I detta fall returnerar vi bara true för att signalera att tillståndet är som önskat.
        // return true;
        // Ändrade till null, true är inte en Properties.
        return null;
    } else {
        throw "Misslyckades att skapa Environment [" + response.statusCode + "]: " + response.contentAsString;
    }
});
