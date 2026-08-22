/**
 * Prepares the final list of custom properties to be associated with a project.
 * @param {VRA:Project} project - VMware Cloud Foundation Automation Project
 * @param {Array/CompositeType(key:string,value:string,encrypted:boolean):customProperties} customProperties
 *
 * @return {Array/Properties}
 */
(function (project, customProperties) {
    var result = new Properties();

    var existingCustomPropertiesMap = new Properties();
    if (project && project.customPropertiesExtension) {
        var custProps = JSON.parse(project.customPropertiesExtension);
        Object.keys(custProps).forEach(function(key) {
            existingCustomPropertiesMap.put(key);
        });
    }

    var customPropertiesJson = JSON.stringify(customProperties);
    var customPropertiesParsed = JSON.parse(customPropertiesJson);
    for (var i = 0; i < customPropertiesParsed.length; i++) {
        var value = customPropertiesParsed[i]['value'];
        //check if value is already encrypted

        var alreadyEncrypted = false;
        var valLen = value.length;
        if (valLen > 11) {
            var subString = value.substring(0, 12);
            if (subString != "((sensitive:") { // value alreay encrypted
                alreadyEncrypted = true;
            }
        }

        if (customPropertiesParsed[i]['encrypted'] && !alreadyEncrypted) {
            value = "((sensitive:" + value + "))";
        }
        result.put(customPropertiesParsed[i]['key'], value);
        // this custom property is not deleted by user
        existingCustomPropertiesMap.remove(customPropertiesParsed[i]['key']);
    }

    // set value of all to be delted custom properties to null so they get deleted from project
    Object.keys(existingCustomPropertiesMap).forEach(function(key) {
        result.put(key, null);
    });

    return result
});
