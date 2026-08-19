/**
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 * @param {VRA:Region} region - VMware Cloud Foundation Automation Region
 *
 * @return {boolean}
 */
(function (host, region) {
    if(!host || !region)
        return false;

    var regionHost = region.host;
    if(regionHost){
       if(regionHost == host){
           return true;
        }
        throw "Please select the correct host's region";
    }
    return false;
});
