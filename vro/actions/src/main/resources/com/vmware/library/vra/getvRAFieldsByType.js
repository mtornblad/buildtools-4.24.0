/**
 * Return VMware Cloud Foundation Automation Connection property for a particular connection and type as input
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 * @param {string} type
 *
 * @return {string}
 */
(function (host, type) {
    var result;
    if(host == null){
        return "";
    }
    switch(type){
    case "connectionType":
        result = host.connectionType;
        break;
    case "name":
        result = host.name;
        break;
    case "vraHost":
        result = host.vraHost;
        break;
    case "user":
        result = host.user;
        break;
    case "sessionMode":
        result = host.sessionMode;
        break;
    }
    System.log("Fetched host " + type + " with value "+ result+ " successfully");
    return result;





});
