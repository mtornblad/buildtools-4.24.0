/**
 * Check if a header parameter is mandatory
 * @param {REST:RESTOperation} operation - REST operation
 * @param {string} headerParamName - header parameter name
 *
 * @return {boolean}
 */
(function (operation, headerParamName) {
    if (operation != null) {
       return operation.isHeaderParamMandatory(headerParamName);
    } 
    return false;
});
