/**
 * Mappar en onboardad User Group till ett Harbor-projekt via dess ID.
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO.
 * @param {string} projectName - Namnet på Harbor-projektet.
 * @param {Properties|number} groupData - Det interna ID:t på User Group eller ett Properties-objekt.
 * @param {number} roleId - (Frivillig) 1=Admin, 2=Developer, 3=Guest, 4=Maintainer. Standard: 2.
 * @param {string} csrfToken - (Frivillig) CSRF-token från getHarborCsrfToken.
 *
 * @return {boolean}
 */
(function (harborHost, projectName, groupData, roleId, csrfToken) {
    if (!harborHost || !projectName || !groupData) {
        System.error("addHarborProjectMember: Saknar obligatoriska parametrar.");
        throw "Saknar obligatoriska parametrar.";
    }

    var userGroupId = (typeof groupData === "object" && groupData.id != null) ? groupData.id : groupData;
    if (!userGroupId) {
        System.warn("addHarborProjectMember: Inget grupp-ID kunde utläsas, hoppar över.");
        return false;
    }

    var rId = (roleId !== null && roleId !== undefined) ? roleId : 2;
    var url = "/api/v2.0/projects/" + encodeURIComponent(projectName) + "/members";

    var payload = {
        "role_id": rId,
        "member_group": { "id": userGroupId }
    };

    var request = harborHost.createRequest("POST", url, JSON.stringify(payload));
    request.contentType = "application/json";
    if (csrfToken) request.setHeader("X-Harbor-CSRF-Token", csrfToken);

    System.log("Mappar UserGroup ID " + userGroupId + " till projekt '" + projectName + "' med Roll " + rId);
    var response = request.execute();

    if (response.statusCode === 201 || response.statusCode === 200 || response.statusCode === 409) return true;
    System.error("Misslyckades att mappa medlem [" + response.statusCode + "]: " + response.contentAsString);
    throw "Misslyckades att mappa medlem [" + response.statusCode + "]: " + response.contentAsString;
});
