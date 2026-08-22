/**
 * Get All Host Tags as composite types
 * @param {VRA:Host} host - VMware Cloud Foundation Automation Host
 *
 * @return {Array/CompositeType(tag:string):tags}
 */
(function (host) {
    var result = new Array();
    if (!host) {
        return result;
    }

    var tags = VraEntitiesFinder.getTags(host);
    if (tags) {
        for (var tag in tags) {
            var tagString = tags[tag].key;
            if (tags[tag].value) {
                tagString = tagString + ":" + tags[tag].value
            }
            result.push({
                "tag": tagString
            });
        }
    }
    return result;
});
