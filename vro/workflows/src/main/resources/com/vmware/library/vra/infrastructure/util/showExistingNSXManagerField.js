/**
 * @param {string} id
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {boolean}
 */
(function (id, host) {
    if(!host || !id){
        return false;
    }
    if(id.length >0){
        return true;
    }
    return false;
});
