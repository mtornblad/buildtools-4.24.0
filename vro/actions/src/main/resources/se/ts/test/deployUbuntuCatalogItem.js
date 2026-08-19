/**
 * @param {VCFA:Host} vcfaHost
 * @param {string} deploymentName
 * @param {string} supervisorNamespaceName
 * @param {string} projectId
 *
 * @return {Properties}
 */
(function (vcfaHost, deploymentName, supervisorNamespaceName, projectId) {
    var restClient = vcfaHost.createRestClient();
    const catalogItemId = '17fc8ac2-bea9-3007-a8dd-6cbc8a66d066';

    var requestBody = {
        "deploymentName":deploymentName,
        "reason":"",
        "projectId": projectId,
        "bulkRequestCount":1,
        "inputs": {
            'join-ad': false,
            'vm-class': 'best-effort-small',
            'vm-image': 'vmi-a217f582984480b37',
            'expose-ssh': true,
            'install-logs': false,
            'root-password': 'Password0!',
            'storage-class': 'cluster1-optimal-datastore-default-policy-raid1',
            'namespace-name': supervisorNamespaceName,
        }
    }

    System.log(JSON.stringify(requestBody));
    var restRequest = restClient.createRequest("POST", 
                   "/catalog/api/items/" + catalogItemId + "/request", JSON.stringify(requestBody));

    var response = restClient.post(restRequest);

    System.log(response.contentAsString);
});
