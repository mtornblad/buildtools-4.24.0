/**
 * Uppdaterar rättigheterna för ett befintligt robotkonto i ett Harbor-projekt.
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor.
 * @param {string} projectName - Namnet på projektet.
 * @param {string} robotName - Namnet på robotkontot (t.ex. 'my-robot').
 * @param {Array/Properties} accessRules - En array av vRO Properties-objekt som definierar de nya rättigheterna. Varje objekt ska ha 'action' och 'resource'. Ex: [{action: "push", resource: "repository"}].
 * @param {string} csrfToken - (Frivillig) CSRF-token från getHarborCsrfToken.
 *
 * @return {Properties}
 */
(function (harborHost, projectName, robotName, accessRules, csrfToken) {
    if (!harborHost || !projectName || !robotName || !accessRules) {
        throw "Saknar obligatoriska parametrar: harborHost, projectName, robotName, accessRules.";
    }

    // Steg 1: Hämta robotens ID.
    var getRobotsUrl = "/api/v2.0/projects/" + encodeURIComponent(projectName) + "/robots";
    var getRobotsRequest = harborHost.createRequest("GET", getRobotsUrl, null);
    var getRobotsResponse = getRobotsRequest.execute();

    if (getRobotsResponse.statusCode !== 200) {
        throw "Misslyckades att hämta robotkonton för projekt '" + projectName + "' [" + getRobotsResponse.statusCode + "]: " + getRobotsResponse.contentAsString;
    }

    var robots = JSON.parse(getRobotsResponse.contentAsString);
    var robotId = null;
    var fullRobotName = "robot$" + projectName + "+" + robotName;

    for (var i = 0; i < robots.length; i++) {
        if (robots[i].name === fullRobotName) {
            robotId = robots[i].id;
            break;
        }
    }

    if (robotId === null) {
        throw "Robotkontot '" + robotName + "' (förväntat namn: " + fullRobotName + ") hittades inte i projektet.";
    }

    // Steg 2: Hämta hela robot-objektet för att få nuvarande status.
    var getRobotUrl = "/api/v2.0/robots/" + robotId;
    var getRobotRequest = harborHost.createRequest("GET", getRobotUrl, null);
    var getRobotResponse = getRobotRequest.execute();
    if (getRobotResponse.statusCode !== 200) {
        throw "Misslyckades att hämta detaljer för robot ID " + robotId + " [" + getRobotResponse.statusCode + "]: " + getRobotResponse.contentAsString;
    }
    var robot = JSON.parse(getRobotResponse.contentAsString);

    // Steg 3: Ersätt access-reglerna för det aktuella projektet.
    var foundProjectPermission = false;
    for (var k = 0; k < robot.permissions.length; k++) {
        if (robot.permissions[k].kind === "project" && robot.permissions[k].namespace === projectName) {
            robot.permissions[k].access = accessRules;
            foundProjectPermission = true;
            break;
        }
    }

    if (!foundProjectPermission) {
        throw "Kunde inte hitta en existerande rättighets-block för projekt '" + projectName + "' på robotkontot.";
    }

    // Steg 4: Bygg payload för PUT-anropet. Vi skickar bara med de fält som är menade att uppdateras.
    var updatePayload = {
        description: robot.description,
        disable: robot.disable,
        permissions: robot.permissions,
        expires_at: robot.expires_at
    };

    var updateUrl = "/api/v2.0/robots/" + robotId;
    var updateRequest = harborHost.createRequest("PUT", updateUrl, JSON.stringify(updatePayload));
    updateRequest.contentType = "application/json";
    if (csrfToken) updateRequest.setHeader("X-Harbor-CSRF-Token", csrfToken);

    System.log("Uppdaterar rättigheter för robotkonto '" + robotName + "' (ID: " + robotId + ")");
    var updateResponse = updateRequest.execute();

    if (updateResponse.statusCode === 200) {
        System.log("Robotkontots rättigheter uppdaterades framgångsrikt.");
        return robot;
    } else {
        throw "Misslyckades att uppdatera robotkonto [" + updateResponse.statusCode + "]: " + updateResponse.contentAsString;
    }
});
