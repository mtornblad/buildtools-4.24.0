/**
 * Hämtar en system-användargrupp från Harbor.
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO.
 * @param {string} groupName - Namnet på gruppen att hämta.
 *
 * @return {Properties}
 */
(function (harborHost, groupName) {
    if (!harborHost || !groupName) throw "Saknar obligatoriska parametrar.";

    var url = "/api/v2.0/usergroups?group_name=" + encodeURIComponent(groupName);
    var request = harborHost.createRequest("GET", url, null);
    var response = request.execute();

    if (response.statusCode === 200) {
        var result = JSON.parse(response.contentAsString);
        for (var i = 0; i < result.length; i++) {
            if (result[i].group_name === groupName) {
                return result[i]; // Innehåller .id som behövs för mappning
            }
        }
        System.warn("Hittade inte User Group med exakt namn: " + groupName);
        return null;
    } else {
        System.error("Misslyckades att hämta User Group [" + response.statusCode + "]: " + response.contentAsString);
        throw "Misslyckades att hämta User Group [" + response.statusCode + "]: " + response.contentAsString;
    }
});
