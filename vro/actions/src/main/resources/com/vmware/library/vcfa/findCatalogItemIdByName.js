/**
 * @param {VCFA:Host} host
 * @param {string} itemName
 *
 * @return {string}
 */
(function (host, itemName) {
    var restClient = host.createRestClient();
    var request = restClient.createRequest("GET", "/catalog/api/items?search=" + itemName, null);
    var response = restClient.get(request);
    var itemsString = response.contentAsString;
    var items = JSON.parse(itemsString).content;
    for each (item in items) {
        if (item.name == itemName) {
            return item.id;
        }
    }
});
