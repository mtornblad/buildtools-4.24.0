/**
 * Converts the tag from composite types to strings
 * @param {Array/CompositeType(tag:string):tags} tags
 *
 * @return {Array/string}
 */
(function (tags) {
    var tagsArray = new Array();
    if (tags && tags.length > 0) {
        for each(var tag in tags) {
            tagsArray.push(tag.tag);
        }
    }
    return tagsArray;
});
