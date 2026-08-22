/**
 * Hämtar ett specifikt Environment från Azure DevOps via REST API.
 * @param {REST:RESTHost} adsHost - REST-hosten för Azure DevOps i vRO.
 * @param {string} organization - Namnet på organisationen.
 * @param {string} project - Id ller Namnet på projektet.
 * @param {number} environmentId - Id på den Environment som ska hämtas.
 *
 * @return {CompositeType(id:string,name:string,project:string):AdsEnvironment}
 */
(function (adsHost, organization, project, environmentId) {


    var url = `/${encodeURIComponent(organization)}/${encodeURIComponent(project)}/_apis/pipelines/environments/${environmentId}?api-version=7.2-preview.1`;

    var request = adsHost.createRequest("GET", url, null);
    System.log("Hämtar Azure DevOps Environment: '" + environmentId + "' från projekt '" + project + "'.");
    var response = request.execute();

    var result = JSON.parse(response.contentAsString);
    // System.debug(JSON.stringify(result,null,2));

    if(response.statusCode !== 200) {
        if(result.typeKey === 'EnvironmentNotFoundException') {
            System.warn(`Miljö ${environmentId} hittades inte i projektet ${project}`);
            return null;
        }
        throw new Error(`Kunde inte hämta miljö ${environmentId} i projekt ${project} (${response.statusCode}): ${result.message}`);
    }

    return {
        id: result.id,
        name: result.name,
        project: result.project.id,
    };
});
