/**
 * Extraherar event-variabler och parsar inbäddad JSON från Aria Automation Event Broker payload.
 * @param {Properties} inputProperties - Den råa payloaden från Event Broker.
 *
 * @return {CompositeType(actionId:string,actionInputs:Properties,actionName:string,approvalEventDescription:string,approvalEventType:string,approvalRequestId:string,approver:string,approverAction:string,blueprintId:string,blueprintVersion:string,catalogItemId:string,catalogItemVersion:string,componentId:string,componentTypeId:string,customProperties:Properties,deploymentId:string,deploymentName:string,deploymentOwner:string,endpointId:string,eventType:string,externalIds:Array/string,failureMessage:string,flavor:string,id:string,image:string,imageRef:string,object:Properties,operation:string,projectId:string,requestId:string,requestInputs:Properties,requestType:string,resourceCount:number,resourceCountIndex:number,resourceIds:Array/string,resourceLink:string,resourceName:string,resourceNames:Array/string,resourceProperties:Properties,resourceRequestId:string,resourceType:string,status:string,tags:Properties,tagsToDelete:Properties,zoneId:string):VCFAInputProperties}
 */
(function (inputProperties) {
    if (!inputProperties) {
        return new Properties();
    }

    var result = new Properties();

    // 1. Extrahera ALLA fält dynamiskt från inputProperties
    var inKeys = inputProperties.keys;
    for (var i = 0; i < inKeys.length; i++) {
        var key = inKeys[i];
        var val = inputProperties.get(key);
        if (val !== null && val !== undefined) {
            result.put(key, val);
        }
    }

    // 2. Hämta resourceProperties (Aria kallar det ibland customProperties)
    var rawProps = inputProperties.get("resourceProperties") || inputProperties.get("customProperties") || new Properties();
    var parsedProps = new Properties();

    // 3. Parsa eventuell JSON inuti resourceProperties
    var keys = rawProps.keys;
    for (var k = 0; k < keys.length; k++) {
        var key = keys[k];
        var value = rawProps.get(key);

        if (typeof value === "string") {
            var trimmedValue = value.trim();
            if ((trimmedValue.indexOf("{") === 0 && trimmedValue.lastIndexOf("}") === trimmedValue.length - 1) || 
                (trimmedValue.indexOf("[") === 0 && trimmedValue.lastIndexOf("]") === trimmedValue.length - 1)) {
                try {
                    value = JSON.parse(trimmedValue);
                } catch (e) {
                }
            }
        }
        parsedProps.put(key, value);
    }

    result.put("resourceProperties", parsedProps);

    System.log("✅ Parsade Event Broker payload för Deployment: " + result.get("deploymentId"));
    return result;
});
