/**
 * Check if a input parameter is mandatory
 * @param {REST:RESTOperation} operation - REST operation object
 * @param {number} index - Index of the input parameter to be checked
 *
 * @return {boolean}
 */
(function (operation, index) {
    if (operation  && operation.inParametersCount > index) {

        if (index < 0 ){
            throw new Error("The index must be a positive number");
        }

     var paramName =  operation.getInParameters()[index];

        // check if the path param is mandatory
        if (index < operation.getPathParamsCount()) {
            return operation.isPathParamMandatory(paramName);

       } else {
            // check mandatory query parameter 
             return  operation.isQueryParamMandatory(paramName);
      }
    } 
    return false;
});
