/**
 * Tar bort ett robotkonto från ett Harbor-projekt.
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor.
 * @param {string} csrfToken - (Frivillig) CSRF-token från getHarborCsrfToken.
 * @param {number} robotId - Id för robot att ta bort
 *
 * @return {boolean}
 */
(function (harborHost, csrfToken, robotId) {
    if (!harborHost) throw "Saknar obligatoriska parametern harborHost";
    if (!robotId) throw "Saknar obligatoriska parametern robotId.";

    var deleteUrl = "/api/v2.0/robots/" + robotId;
    var deleteRequest = harborHost.createRequest("DELETE", deleteUrl, null);
    if (csrfToken) deleteRequest.setHeader("X-Harbor-CSRF-Token", csrfToken);

    System.log(`Raderar Robotkonto ${robotId}`);
    var deleteResponse = deleteRequest.execute();

    if (deleteResponse.statusCode === 404) {
        System.log(`Robotkontot ${robotId} raderades framgångsrikt.`);
        return false;
    }

    if (deleteResponse.statusCode !== 200) {
        System.error("Misslyckades att radera robotkonto [" + deleteResponse.statusCode + "]: " + deleteResponse.contentAsString);
        throw "Misslyckades att radera robotkonto [" + deleteResponse.statusCode + "]: " + deleteResponse.contentAsString;
    }

    System.log(`Robotkontot ${robotId} raderades framgångsrikt.`);
    return true;
});
