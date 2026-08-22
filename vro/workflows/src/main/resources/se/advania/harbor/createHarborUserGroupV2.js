/**
 * Onboardar (skapar) en användargrupp på systemnivå i Harbor.
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO.
 * @param {string} groupName - Namnet på gruppen (t.ex. LDAP-gruppens namn).
 * @param {string} ldapGroupDn - (Frivillig) DN för LDAP-gruppen, krävs om typ är LDAP.
 * @param {number} groupType - (Frivillig) 1=LDAP, 2=HTTP, 3=OIDC. Standard: 1.
 * @param {string} csrfToken - (Frivillig) CSRF-token från getHarborCsrfToken.
 *
 * @return {number}
 */
(function (harborHost, groupName, ldapGroupDn, groupType, csrfToken) {
    if (!harborHost || !groupName) throw "Saknar obligatoriska parametrar: harborHost, groupName.";

    var type = (groupType !== null && groupType !== undefined) ? groupType : 1;
    var payload = { "group_name": groupName, "group_type": type };
    if (type === 1 && ldapGroupDn) payload.ldap_group_dn = ldapGroupDn;

    var url = "/api/v2.0/usergroups";
    var request = harborHost.createRequest("POST", url, JSON.stringify(payload));
    request.contentType = "application/json";
    if (csrfToken) request.setHeader("X-Harbor-CSRF-Token", csrfToken);

    System.log("Skapar system-användargrupp '" + groupName + "' i Harbor.");
    var response = request.execute();

    if (response.statusCode === 201 || response.statusCode === 200) {
        System.log(response.contentAsString);
        var location = response.getAllHeaders().location;
        
        //System.log(JSON.stringify(response.getAllHeaders()));
        var id = parseInt(location.split("/").at(-1));
        System.log("Skapade system-användargrupp med id '" + id + "' i Harbor.");
        return id;
    } else {
        throw "Misslyckades att skapa User Group [" + response.statusCode + "]: " + response.contentAsString;
    }
});
