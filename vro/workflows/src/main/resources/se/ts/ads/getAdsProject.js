/**
 * @param {REST:RESTHost} adsHost - The ADS Host
 * @param {string} organization - ADS Organization
 * @param {string} project - Project ID or project name
 *
 * @return {CompositeType(id:string,name:string):AdsProject}
 * @tag se.ts.ads
 * @tag project
 * @tag ads
 */
(function (adsHost, organization, project) {
    System.log(`Getting for project '${project}' in '${organization}'`);

    var url = `/${organization}/_apis/projects/${encodeURIComponent(project)}?api-version=7.1`;
    System.debug(url);
    var request = adsHost.createRequest("GET", url);

    var response = request.execute();

    System.debug(response.statusCode);

    if(response.statusCode === 404) {
        System.log(`Project '${project}' not found in '${organization}'`);
        return null;
    }

    var result = JSON.parse(response.contentAsString);

    if(response.statusCode !== 200) {
        var msg = `Failed to get project ${project} in ${organization}: ${result.message}`
        System.warn(msg);
        throw new Error(msg);
    }

    // System.debug(JSON.stringify(result,null,2));

    var adsProject = {
        id: result.id,
        name: result.name
    };

    System.log(`Found project '${project}' in '${organization}': ${JSON.stringify(adsProject)}`);

    return adsProject;
});
