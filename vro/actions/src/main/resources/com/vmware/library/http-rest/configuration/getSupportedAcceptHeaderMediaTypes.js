/**
 * Get the supported Accept header media types.
 * @param {REST:RESTOperation} operation - Operation parameter name to return
 *
 * @return {Array/string}
 */
(function (operation) {

    if (operation) {
        return  operation.getSupportedAcceptHeaderMediaTypes();
    }

    return [];
});
