/**
 * @param {Array/CompositeType(zoneId:string,zoneName:string):zones} zones
 *
 * @return {Array/CompositeType(zoneId:string,zoneName:string,priority:number,instancesLimit:number,memoryLimit:number,cpuLimit:number,storageLimit:number):zones}
 */
(function (zones) {
    var propsArray= new Array();
    if(null == zones){
      return propsArray;
    }

    for (var zone in zones){
        System.log(zones[zone])
        propsArray.push(
            {"zoneId": zones[zone].zoneId, 
            "zoneName": zones[zone].zoneName,
            "priority":0,
            "instancesLimit":0, 
            "memoryLimit":0, 
            "cpuLimit":0, 
            "storageLimit":0
         })
    }
    System.debug("Zones grid to be populated is: " + propsArray.length)
    return propsArray;
});
