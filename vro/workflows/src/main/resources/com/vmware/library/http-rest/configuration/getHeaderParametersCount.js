/**
 * Get the name of operation input parameter by specified index
 * @param {REST:RESTOperation} operation - HTTP request header params count
 *
 * @return {number}
 */
(function (operation) {
    if (operation != null && operation.getHeaderParameters()) {
       return operation.getHeaderParameters().length;
    } 
    return 0;
});
