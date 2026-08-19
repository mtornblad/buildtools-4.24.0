/**
 * Get endpoint for a project in ADS
 * @param {REST:RESTHost} adsHost - The ADS Host
 * @param {string} organization - The name of the Azure DevOps organization
 * @param {string} project - Project ID or project name
 * @param {string} endpointId - Endpoint ID
 *
 * @return {CompositeType(id:string,name:string):AdsServiceEndpoint}
 * @tag ads
 * @tag enpoint
 */
(function (adsHost, organization, project, endpointId) {
    if(!adsHost) throw new Error('Missing required argument adsHost');
    if(!organization) throw new Error('Missing required argument organization');
    if(!project) throw new Error('Missing required argument project');
    if(!endpointId) throw new Error('Missing required argument endpointId');

    var path = `/${organization}/${project}/_apis/serviceendpoint/endpoints/${endpointId}`;
    var query = '?api-version=7.1';
    var url = path + query;
    var request = adsHost.createRequest("GET", url, undefined);

    var response = request.execute();
    var result = JSON.parse(response.contentAsString);

    System.debug(`Got result: ${response.statusCode}`)

    if(response.statusCode === 404) {
        System.warn(`No ServiceConnection with id ${endpointId} found in ${organization}/${project}`);
        return null;
    }

    if(response.statusCode !== 200) {
        const msg = `Error getting Service Endpoint: ${result.message}`;
        System.warn(msg);
        throw new Error(msg);
    }

    System.log(JSON.stringify(result,null,2));

    var serviceEnpoint = {
        id: result.id,
        name: result.name,
    };

    System.debug(`Found ServiceEnpoint ${JSON.stringify(serviceEnpoint)}`);

    return serviceEnpoint;

});
