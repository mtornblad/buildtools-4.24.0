/**
 * Tar bort en system-användargrupp helt från Harbor.
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO.
 * @param {Properties|number} groupData - ID eller Properties-objekt på gruppen som ska raderas.
 * @param {string} csrfToken - (Frivillig) CSRF-token från getHarborCsrfToken.
 *
 * @return {boolean}
 */
(function (harborHost, groupData, csrfToken) {
    if (!harborHost || !groupData) {
        System.error("deleteHarborUserGroup: Saknar obligatoriska parametrar.");
        throw "Saknar obligatoriska parametrar.";
    }

    var groupId = (typeof groupData === "object" && groupData.id != null) ? groupData.id : groupData;
    if (!groupId) {
        System.warn("deleteHarborUserGroup: Inget grupp-ID skickades in (förmodligen saknades gruppen). Hoppar över.");
        return true;
    }

    var url = "/api/v2.0/usergroups/" + groupId;
    var request = harborHost.createRequest("DELETE", url, null);
    if (csrfToken) request.setHeader("X-Harbor-CSRF-Token", csrfToken);

    System.log("Raderar User Group ID: " + groupId);
    var response = request.execute();

    if (response.statusCode === 200 || response.statusCode === 204) {
        return true;
    } else if (response.statusCode === 404) {
        System.warn("User Group med ID " + groupId + " hittades inte, redan raderad?");
        return true;
    } else {
        System.error("Misslyckades att radera User Group [" + response.statusCode + "]: " + response.contentAsString);
        throw "Misslyckades att radera User Group [" + response.statusCode + "]: " + response.contentAsString;
    }
});
