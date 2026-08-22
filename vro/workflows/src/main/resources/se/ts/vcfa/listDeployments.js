/**
 * @param {VCFA:Host} vcfaHost - VCFAHost
 * @param {string} blueprintId - (Optional) Blueprint Id
 * @param {string} projectId - (Optional) Project Id
 *
 * @return {Properties}
 */
(function (vcfaHost, blueprintId, projectId) {
    if(!vcfaHost) throw new Error(`Missing input vcfaHost`);

    var url = "/deployment/api/deployments";
    var client = vcfaHost.createRestClient();
    var request = client.createRequest("GET",url);
    var response = client.execute(request);

    if (response.statusCode !== 200) throw "VCFA API svarade med felkod: " + response.statusCode;

    var result = JSON.parse(response.contentAsString);

    var deployments = result.content;

    if(blueprintId) {
        deployments = deployments.filter(x => x.blueprintId === blueprintId);
    }

    if(projectId) {
        deployments = deployments.filter(x => x.projectId === blueprintId);
    }

    System.debug(JSON.stringify(deployments,null,2));

    var deploymentNames = deployments.reduce( (ps,d) => {
        ps.put(d.id,d.name); 
        return ps;}
    , new Properties());

    // System.debug(JSON.stringify(deploymentNames,null,2));
    return deploymentNames;
});
