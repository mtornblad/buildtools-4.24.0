/**
 * Get project tags as a composite type
 * @param {VRA:Project} project - VMware Cloud Foundation Automation Project
 *
 * @return {Array/CompositeType(tag:string):tags}
 */
(function (project) {
    var tagsArray = new Array();

    if (!project || !project.host) {
        return tagsArray;
    }

    var projectId = project.id;
    var host = project.host;

    var response = VraEntitiesFinder.getProjectResourceMetadata(project.host, project.id);
    if (!response || !response.tags) {
        return tagsArray;
    }
    var tags = response.tags;

    for (var tag in tags) {
        var tagString = tags[tag].key;
        if (tags[tag].value) {
            tagString = tagString + ":" + tags[tag].value;
        }
        var tagProperties = new Properties();
        tagProperties.put("tag", tagString);
        tagsArray.push(tagProperties);
    }

    return tagsArray;
});
