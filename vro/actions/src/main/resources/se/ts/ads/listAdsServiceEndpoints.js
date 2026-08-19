/**
 * Get endpoints for a project in ADS
 * @param {REST:RESTHost} adsHost - The ADS Host
 * @param {string} organization - The name of the Azure DevOps organization
 * @param {string} project - Project ID or project name
 * @param {string} type - Type of the service endpoints.
 *
 * @return {Array/CompositeType(id:string,name:string):AdsServiceEndpoint}
 */
(function (adsHost, organization, project, type) {
    if(!adsHost) throw new Error('Missing required argument adsHost');
    if(!organization) throw new Error('Missing required argument organization');
    if(!project) throw new Error('Missing required argument project');

    var query = '?api-version=7.1';

    if(type) query += `&type=${encodeURIComponent(type)}`;

    var url = `/${organization}/${project}/_apis/serviceendpoint/endpoints${query}`;
    System.log(url);
    var request = adsHost.createRequest("GET",url,undefined);

    // var response = new RESTResponse();
    var response = request.execute();

    System.log(response.statusCode);

    if(response.statusCode !== 200) {
        const msg = `Error from server: ${response.statusCode}`;
        System.warn(msg);
        throw new Error(msg);
    }

    var result = JSON.parse(response.contentAsString);

    return result.value.map( x => ({
        id: x.id,
        name: x.name
    }));
});
