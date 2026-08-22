/**
 * @param {VCFA:Host} vcfaHost
 * @param {string} resourceType
 * @param {string} projectId
 * @param {string} deploymentId
 *
 * @return {Array/Properties}
 */
(function (vcfaHost, resourceType, projectId, deploymentId) {
    if(!vcfaHost) throw new Error(`Missing input vcfaHost`);

    var path = "/deployment/api/resources";

    var instances = [];

    var queries = { 
        page: 0,
        size: 20
    };

    if(resourceType) {
        queries.resourceTypes = encodeURIComponent(resourceType);
    }

    if(projectId) {
        queries.projects = projectId;
    }

    while(true) {
        System.debug(JSON.stringify(queries,null,2));

        var query = queries.size
            ? Object.keys(queries)
                .reduce((qs,q) => qs+`${qs?"&":""}${encodeURIComponent(q)}=${encodeURIComponent(queries[q])}`, "")
            : "";

        var url = query ? `${path}?${query}` : path;
        
        System.debug(url);
        
        var client = vcfaHost.createRestClient();
        var request = client.createRequest("GET",url);
        var response = client.execute(request);

        if (response.statusCode !== 200) throw "VCFA API svarade med felkod: " + response.statusCode;

        var result = JSON.parse(response.contentAsString);

        // System.log(JSON.stringify(result,null,2));

        var items = result.content;

        if(deploymentId) {
            items = items.filter(x => x.deploymentId === deploymentId);
        }

        if(items.length>0) {
            instances = instances.concat(items);
        }

        if(result.last) {
            return instances;
        }
        
        queries.page++;

    }
});
