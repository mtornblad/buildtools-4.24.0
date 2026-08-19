/**
 * Get the name of operation input parameter by specified index
 * @param {REST:RESTOperation} operation - HTTP request header parameters count
 *
 * @return {string}
 */
(function (operation) {

    if (operation) {
        return operation.getDefaultContentType();
    }

    return [];
});
