/**
 * @param {string} projectId
 * @param {VCFA:Host} vcfaHost - Optional VCFA Host
 *
 * @return {Properties}
 * @tag project
 * @tag properties
 */
(function (projectId, vcfaHost) {
    /**
     * @returns {Properties} project properties
     */

    // var host  =  new VCFAHost();
    var host = vcfaHost ? vcfaHost : System.getModule("se.ts.test").getSharedVcfaHost();
    var client = host.createRestClient();

    var method = "GET";
    var apiUrl = "/project-service/api/projects/"+projectId;

    var request = client.createRequest(method, apiUrl); //, JSON.stringify(payload));
    var response = client.execute(request);

    if(response.statusCode === 404) {
        var message = `Project ${projectId} not found: ${response.statusMessage}`;
        System.error(message);
        throw new Error(message);
    }

    if(response.statusCode !== 200) {
        var message = `Failed to get project ${projectId}: ${response.statusMessage} (${response.statusCode})`;
        System.error(message);
        throw new Error(message);
    }

    // System.log(response.statusCode);

    var project = JSON.parse(response.contentAsString);
    // System.debug(JSON.stringify(project,null,2));
    return project.properties;
});
