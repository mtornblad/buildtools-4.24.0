/**
 * @param {VCFA:Host} host
 * @param {string} itemId
 *
 * @return {Array/VCFA:Project}
 */
(function (host, itemId) {
    var restClient = host.createRestClient();
    var request = restClient.createRequest("GET", "/catalog/api/items/" + itemId, null);
    var response = restClient.get(request);
    var itemString = response.contentAsString;
    var item = JSON.parse(itemString);
    var projectIds = item.projectIds;
    var projects = new Array();
    for each (var projectId in projectIds) {
        projects.push(host.projectService.getProject(projectId));
    }
    System.log(projects);
    return projects;
});
