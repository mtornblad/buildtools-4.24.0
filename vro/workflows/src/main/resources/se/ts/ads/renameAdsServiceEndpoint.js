/**
 * Get endpoint for a project in ADS
 * @param {REST:RESTHost} adsHost - The ADS Host
 * @param {string} organization - The name of the Azure DevOps organization
 * @param {string} project - Project ID or project name
 * @param {string} endpointId - Endpoint ID
 * @param {string} newEndpointName - The new name
 *
 * @return {boolean}
 * @tag rename
 * @tag service-enpoint
 */
(function (adsHost, organization, project, endpointId, newEndpointName) {
    if(!adsHost) throw new Error('Missing required argument adsHost');
    if(!organization) throw new Error('Missing required argument organization');
    if(!project) throw new Error('Missing required argument project');
    if(!endpointId) throw new Error('Missing required argument endpointId');
    if(!newEndpointName) throw new Error('Missing required argument newEndpointName');

    const url = `/${organization}/${project}/_apis/serviceendpoint/endpoints/${endpointId}?api-version=7.1`;
    const getRequest = adsHost.createRequest("GET", url, undefined);
    const getResponse = getRequest.execute();

    System.debug(`Got GET Response ${getResponse.statusCode}`);

    const getResult = JSON.parse(getResponse.contentAsString);

    System.debug(JSON.stringify(getResult,null,2));

    if(getResponse.statusCode !== 200) {
        System.warn(`Error getting Service Endpoint: ${getResult.message}`);
        throw new Error(`ServiceEnpoint ${endpointId} not found`);
    }

    if(newEndpointName === getResult.name) {
        System.log(`ServiceEndpoint ${endpointId} name ${getResult.name} is not changed`);
        return false;
    }

    getResult.name = newEndpointName;

    System.debug(JSON.stringify(getResult,null,2));
        
    const putRequest = adsHost.createRequest("PUT", url, JSON.stringify(getResult));
    putRequest.contentType = "application/json";

    const putResponse = putRequest.execute();
    System.debug(`Got PUT Response ${putResponse.statusCode}`);
    System.debug(putResponse.contentAsString);

    if(putResponse.statusCode !== 200) {
        const putResult = JSON.parse(putRequest.contentAsString);
        System.warn(`Failed to update ServicveEndpoint ${endpointId} (${putResponse.statusCode}): ${putResult.message}`);
        throw new Error(`Update failed: ${putResult.message}`);
    }

    return true;
});
