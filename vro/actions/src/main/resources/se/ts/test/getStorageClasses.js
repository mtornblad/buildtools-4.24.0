/**
 * @param {VCFA:Host} vcfahost
 *
 * @return {Array/string}
 * @tag labb
 * @tag storageclass
 */
(function (vcfahost) {
    var restclient = vcfahost.createRestClient();

    var restrequest = restclient.createRequest("GET", "/cloudapi/v1/storageClasses?page=1&pageSize=25");
    restrequest.setHeader('accept', 'application/json;version=9.0.0' );
    var response = restclient.execute(restrequest);
    System.log(response.contentAsString);
    System.log(response.statusCode);
    var json = JSON.parse(response.contentAsString);
    var returnvalue =  json.values.map(x=>x.name);
    System.log(returnvalue);
    return returnvalue;
});
