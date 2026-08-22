/**
 * Get endpoint for a project in ADS
 * @param {REST:RESTHost} adsHost - The ADS Host
 * @param {string} organization - The name of the Azure DevOps organization
 * @param {string} project - Project ID or project name
 * @param {string} endpointName - Endpoint name
 *
 * @return {CompositeType(id:string,name:string):AdsServiceEndpoint}
 */
(function (adsHost, organization, project, endpointName) {
    if(!adsHost) throw new Error('Missing required argument adsHost');
    if(!organization) throw new Error('Missing required argument adsHost');
    if(!project) throw new Error('Missing required argument adsHost');
    if(!endpointName) throw new Error('Missing required argument endpointId');

    System.log(`Searching for ServiceEndpoint with name ${endpointName} in project ${organization}/${project}`);

    var path = `/${organization}/${project}/_apis/serviceendpoint/endpoints`;
    var query = `?api-version=7.1&endpointNames=${encodeURIComponent(endpointName)}`;
    var url = path + query;
    var request = adsHost.createRequest("GET", url, undefined);

    var response = request.execute();

    System.debug(response.statusCode);
    if(response.statusCode !== 200) {
        
        const msg = `Error getting Service Endpoint from server ${adsHost.name}: ${url} -> ${response.statusCode}`;
        System.warn(msg);
        throw new Error(msg);
    }

    var result = JSON.parse(response.contentAsString);

    if(!result.value || result.value.length <1) { 
        System.log(`Found no ServiceEndpoint with name ${endpointName} in project ${organization}/${project}`);
        return null;
    };

    var serviceEndpoint = result.value[0];

    System.log(`Found ServiceEndpoint ${serviceEndpoint.name} (${serviceEndpoint.id})`);

    return {
        id: serviceEndpoint.id,
        name: serviceEndpoint.name,
    }
});
