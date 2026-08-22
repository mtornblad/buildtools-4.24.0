/**
 * Uppdaterar en system-användargrupp i Harbor.
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO.
 * @param {Properties|number} groupData - ID eller Properties-objekt på gruppen som ska uppdateras.
 * @param {string} newGroupName - Det nya gruppnamnet.
 * @param {string} newLdapGroupDn - Det nya LDAP DN:et.
 * @param {string} csrfToken - (Frivillig) CSRF-token från getHarborCsrfToken.
 *
 * @return {boolean}
 */
(function (harborHost, groupData, newGroupName, newLdapGroupDn, csrfToken) {
    if (!harborHost || !groupData || !newGroupName) {
        System.error("updateHarborUserGroup: Saknar obligatoriska parametrar.");
        throw "Saknar obligatoriska parametrar.";
    }

    var groupId = (typeof groupData === "object" && groupData.id != null) ? groupData.id : groupData;
    if (!groupId) {
        System.warn("updateHarborUserGroup: Inget grupp-ID kunde utläsas, kan inte uppdatera.");
        return false;
    }

    var payload = { "group_name": newGroupName, "group_type": 1 };
    if (newLdapGroupDn) payload.ldap_group_dn = newLdapGroupDn;

    var url = "/api/v2.0/usergroups/" + groupId;
    var request = harborHost.createRequest("PUT", url, JSON.stringify(payload));
    request.contentType = "application/json";
    if (csrfToken) request.setHeader("X-Harbor-CSRF-Token", csrfToken);

    System.log("Uppdaterar User Group ID " + groupId);
    var response = request.execute();

    if (response.statusCode === 200) {
        System.log("User Group uppdaterades.");
        return true;
    } else {
        System.error("Misslyckades att uppdatera User Group [" + response.statusCode + "]: " + response.contentAsString);
        throw "Misslyckades att uppdatera User Group [" + response.statusCode + "]: " + response.contentAsString;
    }
});
