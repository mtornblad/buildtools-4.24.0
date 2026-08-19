/**
 * @param {VRA:CloudAccountVsphere} account - vSphere cloud account
 *
 * @return {Array/Properties}
 */
(function (account) {
    var result = new Array();
    if (!account || !account.tags) {
        return result;
    }
    var tags = account.tags
    for (var tag in tags) {
        var tagString = tags[tag].key;
        if (tags[tag].value) {
            tagString = tagString + ":" + tags[tag].value
        }
        result.push({
            "tag": tagString
        });
    }
    System.debug("vSphere Cloud Account '" + account.name + "' has '" + result.length + "' tag(s).");
    return result;
});
