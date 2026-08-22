/**
 * @param {VCFA:Host} vcfaHost - VCFAHost
 * @param {string} deploymentId - DeploymentId Id
 *
 * @return {Properties}
 */
(function (vcfaHost, deploymentId) {
    if(!vcfaHost) throw 'Missing input vcfaHost';
    if(!deploymentId) throw 'Missing input vcfaHost';

    var url = `/deployment/api/deployments/${deploymentId}/resources`;
    var client = vcfaHost.createRestClient();
    var request = client.createRequest("GET", url);
    var response = client.execute(request);

    if (response.statusCode !== 200) throw "VCFA API svarade med felkod: " + response.statusCode;

    var result = JSON.parse(response.contentAsString);

    // System.debug(JSON.stringify(result,null,2));

    var resources = result.content.reduce( (ps,r) => {
            ps.put(r.id,r.name);
            return ps;
        }, new Properties());

    System.debug(JSON.stringify(resources,null,2));

    return resources;
});
