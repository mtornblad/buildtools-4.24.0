/**
 * Get the supported content types for a RESTOperation object, the default is first item in the returned list
 * @param {REST:RESTOperation} restOperation
 *
 * @return {Array/string}
 */
(function (restOperation) {
    var defautContnetType = restOperation.getDefaultContentType();
    var types = restOperation.getSupportedContentTypes();
    var result = [];
    result.push(defautContnetType);

    for (var k in types) {
     if (!(defautContnetType == types[k])) {
        result.push (types[k]);
     }
    } 

    return result; 

});
