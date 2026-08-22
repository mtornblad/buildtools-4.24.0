/**
 * @param {string} timeout
 *
 * @return {boolean}
 */
(function (timeout) {
    if(!timeout || timeout == ""){
        return true;
    }
    var lastChar = timeout.charAt(timeout.length-1);
    if(lastChar != 'd' && lastChar != 'h' && lastChar != 'm' && lastChar != 's'){
        System.error("Timeout value is invalid.")
        throw "Timeout value is invalid.";
    }
    var time = timeout.substring(0, timeout.length-1);
    if (!time || isNaN(time) || time <= 0 || time.indexOf(".") !=-1) {
        System.error("Timeout value is invalid.")
        throw "Timeout value is invalid.";
    }
    return true;

});
