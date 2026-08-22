/**
 * Converts the project custom properties to custom type
 * @param {VRA:Project} project - VMware Cloud Foundation Automation Project
 *
 * @return {Array/CompositeType(key:string,value:string,encrypted:boolean):customProperties}
 */
(function (project) {
    var result = new Array();

    if (!project || !project.customPropertiesExtension) {
        return result;
    }

    var custProps = JSON.parse(project.customPropertiesExtension);
    Object.keys(custProps).forEach(function(key) {
        var propObj = new Properties();
        propObj.put("key", key);
        propObj.put("encrypted", false);
        var value = custProps[key]
        if (value) {
            propObj.put("value", value);
            if (value.indexOf("((secret") == 0) {
                propObj.put("encrypted", true);
            }

        }
        result.push(propObj);
    });
    return result;
});
