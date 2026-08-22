/**
 * Tar bort ett robotkonto från ett Harbor-projekt.
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor.
 * @param {string} robotName - Namnet på robotkontot (t.ex. 'my-robot', inte det fullständiga 'robot$my-project+my-robot').
 * @param {string} csrfToken - (Frivillig) CSRF-token från getHarborCsrfToken.
 * @param {number} projectID
 *
 * @return {boolean}
 */
(function (harborHost, robotName, csrfToken, projectID) {
    if (!harborHost || !projectID || !robotName) {
        System.error("Saknar obligatoriska parametrar i deleteHarborRobotAccount.");
        throw "Saknar obligatoriska parametrar: harborHost, projectID, robotName.";
    }

    // Steg 1: Hämta alla robotkonton för projektet för att hitta rätt ID.
    var getUrl = "/api/v2.0/robots/?q=Level=project,ProjectID="+projectID;
    var getRequest = harborHost.createRequest("GET", getUrl, null);
    var getResponse = getRequest.execute();

    if (getResponse.statusCode !== 200) {
        System.error("Misslyckades att hämta robotkonton för projekt '" + projectID + "'");
        throw "Misslyckades att hämta robotkonton för projekt '" + projectID + "' [" + getResponse.statusCode + "]: " + getResponse.contentAsString;
    }

    var robots = JSON.parse(getResponse.contentAsString);
    var robotId = null;

    for (var i = 0; i < robots.length; i++) {
        if (robots[i].name ===  robotName) {
            robotId = robots[i].id;
            break;
        }
    }

    if (robotId === null) {
        System.warn("Robotkontot '" + robotName + "' (förväntat namn: " + fullRobotName + ") hittades inte i projektet. Inget att radera.");
        return true;
    }

    // Steg 2: Radera robotkontot med det funna ID:t.
    var deleteUrl = "/api/v2.0/robots/" + robotId;
    var deleteRequest = harborHost.createRequest("DELETE", deleteUrl, null);
    if (csrfToken) deleteRequest.setHeader("X-Harbor-CSRF-Token", csrfToken);

    System.log("Raderar robotkonto '" + robotName + "' (ID: " + robotId + ") från projekt: " + projectID);
    var deleteResponse = deleteRequest.execute();

    if (deleteResponse.statusCode === 200) {
        System.log("Robotkontot raderades framgångsrikt.");
        return true;
    } else {
        System.error("Misslyckades att radera robotkonto [" + deleteResponse.statusCode + "]: " + deleteResponse.contentAsString);
        throw "Misslyckades att radera robotkonto [" + deleteResponse.statusCode + "]: " + deleteResponse.contentAsString;
    }
});
