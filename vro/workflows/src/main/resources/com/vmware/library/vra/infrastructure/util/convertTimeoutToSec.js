/**
 * @param {string} timeout
 * @param {boolean} timeoutCheck
 *
 * @return {number}
 */
(function (timeout, timeoutCheck) {
    if(timeout == "" || !timeoutCheck){
        return;
    }
    if(timeoutCheck){
        var lastChar = timeout.charAt(timeout.length-1);
        var time = timeout.substring(0, timeout.length-1);
        if (!time || isNaN(time) || time <= 0 || time.indexOf(".") !=-1) {
            return "";
        }
        if(lastChar == 'd'){
            return time*86400;
        }else if(lastChar =='h'){
            return time*3600;
        }else if(lastChar == 'm'){
            return time*60;
        }else if(lastChar == 's'){
            return time;
        }
    }
});
