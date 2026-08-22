/**
 * @param {VCFA:Host} host
 *
 * @return {Array/string}
 */
(function (host) {
    var restClient = host.createRestClient();
    var request = restClient.createRequest("GET", "/catalog/api/items", null);
    var response = restClient.get(request);
    var itemsString = response.contentAsString;
    var items = JSON.parse(itemsString).content;
    var result = new Array();
    for each (item in items) {
        result.push(item.name);
    }

    System.log(result);
    return result;
});
