/**
 * Create a endpoint for a project in ADS
 * @param {REST:RESTHost} adsHost - The ADS Host
 * @param {string} organization - The name of the Azure DevOps organization
 * @param {string} projectId - ADS Project ID
 * @param {string} endpointId - Name of the endpoint
 *
 * @return {boolean}
 * @tag service-enpoint
 * @tag delete
 * @tag ads
 */
(function (adsHost, organization, projectId, endpointId) {
    if(!adsHost) throw new Error('Missing required argument adsHost');
    if(!organization) throw new Error('Missing required argument organization');
    if(!projectId) throw new Error('Missing required argument projectId');
    if(!endpointId) throw new Error('Missing required argument endpointName');

    var deep = true; // delete the spn created by endpoint

    var path= `/${organization}/_apis/serviceendpoint/endpoints/${endpointId}`
    var query=`?projectIds=${encodeURIComponent(projectId)}&deep=${deep}&api-version=7.1`
    var url = path + query;
    System.debug(`Using url. ${url}`);
    var request = adsHost.createRequest("DELETE", url);
    request.contentType = "application/json";

    var response = request.execute();

    System.debug(`Response statud code: ${response.statusCode}`);
    System.debug(response.contentAsString);

    const okStatusCodes = [200,204];

    if(!okStatusCodes.includes(response.statusCode)) {
        var result = JSON.parse(response.contentAsString);
        var msg = `Failed to delete Serviceendpoint: ${response.statusCode} - ${result.message}`;
        System.error(msg);
        throw new Error(msg);
    }

    System.log(`Deleted ServiceEnpoint ${endpointId}`);
    return true;
});
