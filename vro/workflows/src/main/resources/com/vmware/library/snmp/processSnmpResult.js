/**
 * Processes SnmpResult object and returns Array:Properties, which is suitable for workflow output parameter.
 * @param {SNMP:SnmpResult} snmpResult
 *
 * @return {Array/Properties}
 */
(function (snmpResult) {
    if (snmpResult == null) {
        return null;
    }
    var resArray = [];
    if (snmpResult.type == "Array"){
       var items = snmpResult.arrayValue;
       for (var i = 0; i < items.length; i++) {
          resArray.push(processItem(items[i]));
       }
    } else {
       resArray.push(processItem(snmpResult));
    }
    return resArray;

    function processItem(item) {
       var resProp = new Properties();
       resProp.put("oid", item.oid);
       resProp.put("type", item.type);
       resProp.put("snmpType", item.snmpType);
       resProp.put("value", item.stringValue);

       return resProp;
    }
});
