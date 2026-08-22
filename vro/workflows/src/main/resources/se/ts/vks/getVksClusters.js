/**
 * @param {VCFA:Host} vcfaHost
 * @param {string} namespace
 *
 * @return {Properties}
 * @tag vks
 */
(function (vcfaHost, namespace) {
    // var host = new VCFAHost();
    if(!vcfaHost) throw new Error(`Missing input vcfaHost`);

    var endpoint = "/deployment/api/resources";
    var query = `?resourceTypes=CCI.Supervisor.Resource&size=100`;
    var url = endpoint + query;

    var client = vcfaHost.createRestClient();

    var request = client.createRequest("GET",url);
    var response = client.execute(request);
    if (response.statusCode !== 200) throw "VCFA API svarade med felkod: " + response.statusCode;

    var result = JSON.parse(response.contentAsString);
    var clusters = result.content.filter(x => x.properties && x.properties.manifest && x.properties.manifest.kind === 'Cluster');

    if(namespace) {
        clusters = clusters.filter(x => x.properties.manifest.metadata.namespace === namespace);
    }

    return clusters.reduce( (ps,c) => {
        ps.put(c.id, c.properties.manifest.metadata.name);
        return ps;
    },new Properties());
});
