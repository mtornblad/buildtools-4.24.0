/**
 * @param {VCFA:Host} vcfaHost - VCFAHost
 * @param {string} deploymentId - DeploymentId Id
 * @param {string} resourceId - Resource Id
 * @param {string} property - Property
 *
 * @return {Properties}
 */
(function (vcfaHost, deploymentId, resourceId, property) {
	if(!vcfaHost) throw 'Missing input vcfaHost';
	if(!deploymentId) throw 'Missing input vcfaHost';
	if(!resourceId) throw 'Missing input vcfaHost';

	var url = `/deployment/api/deployments/${deploymentId}/resources/${resourceId}`;
	var client = vcfaHost.createRestClient();
	var request = client.createRequest("GET", url);
	var response = client.execute(request);

	if (response.statusCode !== 200) throw "VCFA API svarade med felkod: " + response.statusCode;

	var result = JSON.parse(response.contentAsString);
	var value = result.properties[property];

	System.debug(value);

	return value;
});
