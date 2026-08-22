/**
 * Converts Map extension JSON string to Properties Object.
 * @param {string} mapExtension - Input JSON string containing Map extension
 *
 * @return {Properties}
 */
(function (mapExtension) {
    if(mapExtension){
        var mapExtensionObject = JSON.parse(mapExtension);

        var customProperties = new Properties();
        for (var key in mapExtensionObject) {
            customProperties.put(key, mapExtensionObject[key]);
        }
        return customProperties;
    }
    System.log("Invalid input");
});
