/**
 * Hämtar medlemskapet för en specifik grupp (eller användare) i ett projekt för att t.ex. få memberId.
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO.
 * @param {string} projectName - Namnet på Harbor-projektet.
 * @param {string} entityName - Namnet på gruppen i projektet.
 *
 * @return {Properties}
 */
(function (harborHost, projectName, entityName) {
    if (!harborHost || !projectName || !entityName) throw "Saknar obligatoriska parametrar.";

    var url = "/api/v2.0/projects/" + encodeURIComponent(projectName) + "/members?entityname=" + encodeURIComponent(entityName);
    var request = harborHost.createRequest("GET", url, null);
    var response = request.execute();

    if (response.statusCode === 200) {
        var members = JSON.parse(response.contentAsString);
        for (var i = 0; i < members.length; i++) {
            if (members[i].entity_name === entityName) return members[i];
        }
        return null;
    } else {
        throw "Misslyckades att hämta projektmedlem [" + response.statusCode + "]: " + response.contentAsString;
    }
});
