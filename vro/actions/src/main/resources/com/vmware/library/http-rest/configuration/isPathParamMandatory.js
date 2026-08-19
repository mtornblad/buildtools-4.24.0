/**
 * Check if a path parameter is mandatory
 * @param {REST:RESTOperation} operation - REST operation object
 * @param {string} pathParamName - path parameter name
 *
 * @return {boolean}
 */
(function (operation, pathParamName) {
    if (operation != null) {
       return operation.isPathParamMandatory(pathParamName);
    } 
    return false;
});
