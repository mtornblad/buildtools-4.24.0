/**
 * Check if a query parameter is mandatory
 * @param {REST:RESTOperation} operation - REST operation object
 * @param {string} queryParamName - query parameter name
 *
 * @return {boolean}
 */
(function (operation, queryParamName) {
    if (operation != null) {
       return operation.isQueryParamMandatory(queryParamName);
    } 
    return false;
});
