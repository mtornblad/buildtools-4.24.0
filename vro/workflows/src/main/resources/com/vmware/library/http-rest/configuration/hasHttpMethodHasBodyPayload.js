/**
 * Get the name of operation input parameter by specified index
 * @param {string} methodName - method name
 *
 * @return {boolean}
 */
(function (methodName) {
    var methodsWithBodyParams = {
       'POST' : true , 
        'PUT'  : true,
        'DELETE' : true,  // the RFC do not forbid the delete method to has content 
        'OPTIONS' : true,
        'CONNECT' : true,
         'PATCH' : true 
    };

    if (methodsWithBodyParams[methodName]) return true;

    return false;
});
