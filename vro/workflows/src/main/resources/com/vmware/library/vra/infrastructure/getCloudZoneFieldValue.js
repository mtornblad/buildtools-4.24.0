/**
 * Get a value for a given zone and specific field. 
 * @param {VRA:Zone} zone - VMware Cloud Foundation Automation Zone
 * @param {string} type
 *
 * @return {string}
 */
(function (zone, type) {
    var result;
    if(zone == null){
        return "";
    }
    switch(type){
    case "name":
        result = zone.name;
        break;
    case "description":
        result = zone.description;
        break;
    case "placementPolicy":
        result = zone.placementPolicy;
        break;
    case "tags":
        result = zone.tags;
        break;
    }
    System.log("Field :"+type+" , Result : "+ result);
    return result;
});
