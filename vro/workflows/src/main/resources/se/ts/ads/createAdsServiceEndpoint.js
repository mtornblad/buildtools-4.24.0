/**
 * Create a endpoint for a project in ADS
 * @param {REST:RESTHost} adsHost - The ADS Host
 * @param {string} organization - The name of the Azure DevOps organization
 * @param {CompositeType(id:string,name:string):AdsProject} project - ADS Project
 * @param {string} endpointName - Name of the endpoint
 * @param {string} endpointType - The type of the endpoint
 * @param {string} endpointUrl - The url of the endpoint
 * @param {CompositeType(username:string,password:SecureString):BasicAuthentication} endpointCredentials
 *
 * @return {CompositeType(id:string,name:string):AdsServiceEndpoint}
 */
(function (adsHost, organization, project, endpointName, endpointType, endpointUrl, endpointCredentials) {
    if(!adsHost) throw new Error('Missing required argument adsHost');
    if(!organization) throw new Error('Missing required argument adsHost');
    if(!project) throw new Error('Missing required argument adsHost');

    if(!endpointName) throw new Error('Missing required argument endpointName');
    if(!endpointType) throw new Error('Missing required argument endpointType');
    if(!endpointUrl) throw new Error('Missing required argument endpointUrl');
    if(!endpointCredentials) throw new Error('Missing required argument endpointCredentials');

    var url = `/${organization}/${project.id}/_apis/serviceendpoint/endpoints?api-version=7.1`;
    System.debug(`Using url. ${url}`);

    var content = {
      name: endpointName,
      type: endpointType,
      url: endpointUrl,
      authorization: {
        scheme: "UsernamePassword",
        parameters: {
          username: endpointCredentials.username,
          password: endpointCredentials.password,
          registry: endpointUrl,
        }
      },
      serviceEndpointProjectReferences: [
        {
          projectReference: {
            id: project.id,
            name: project.name
          },
          name: endpointName
        }
      ]
    };

    // System.debug(JSON.stringify(content,null,2));

    var request = adsHost.createRequest("POST", url, JSON.stringify(content));
    request.contentType = "application/json";

    var response = request.execute();

    // System.debug(response.statusCode);

    if(response.statusCode !== 200) {
        var error =  JSON.parse(response.contentAsString);
        System.warn(JSON.stringify(error,null,2));
        const msg = `Error creating ServiceEndpoint (${response.statusCode}): ${error.message}`;
        System.warn(msg);
        throw new Error(msg);
    }

    var result = JSON.parse(response.contentAsString);

    // System.log(JSON.stringify(result,null,2));

    var endpoint = {
        id: result.id,
        name: result.name,
    };

    System.log(`Created endpoint: ${JSON.stringify(endpoint)}`);

    return endpoint;
});
