/**
 * To convert tags string to Array of Properties
 * @param {Array/string} tagStringSArray
 *
 * @return {Array/Properties}
 */
(function (tagStringSArray) {
    var tagPropertiesArray = [];
    for (tag in tagStringSArray) {
        if (!tagStringSArray[tag]) {
            continue;
        }
        var tagString = tagStringSArray[tag];
        if (tagString)
            tagString = tagString.trim();
        if (tagString.length > 0) {
            var vraTag = new Properties();    
            if (tagString.charAt(0) === ":") {
                vraTag.key = tagString;
                tagPropertiesArray.push(vraTag);
                continue;
            }
            var indexOfFirstColon = tagString.indexOf(':');
            var tagStringLength = tagString.length;
            var key = tagString.substr(0, indexOfFirstColon === -1 ? tagStringLength : indexOfFirstColon).trim();
            vraTag.key = key;
            var value = "";
            if (indexOfFirstColon > 0) {
                value = tagString.substr(indexOfFirstColon + 1, tagStringLength).trim();
            }
            vraTag.value = value;
            tagPropertiesArray.push(vraTag);
        }
    }
    return tagPropertiesArray;
});
