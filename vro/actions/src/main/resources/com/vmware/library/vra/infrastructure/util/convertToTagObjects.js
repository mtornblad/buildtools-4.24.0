/**
 * @param {Array/string} tagStringSArray
 *
 * @return {Array/VRA:Tag}
 */
(function (tagStringSArray) {
    var tagObjectsArray = [];
    for (tag in tagStringSArray) {
        if (!tagStringSArray[tag]) {
            continue;
        }
        var tagString = tagStringSArray[tag];
        if (tagString)
            tagString = tagString.trim();
        if (tagString.length > 0) {
            var vraTag = new VraTag();
            if (tagString.charAt(0) === ":") {
                vraTag.key = tagString;
                tagObjectsArray.push(vraTag);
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

            tagObjectsArray.push(vraTag);
        }
    }
    return tagObjectsArray;
});
