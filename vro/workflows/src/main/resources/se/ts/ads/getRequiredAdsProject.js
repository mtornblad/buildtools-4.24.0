/**
 * @param {REST:RESTHost} adsHost - The ADS Host
 * @param {string} organization - ADS Organization
 * @param {string} project - Project ID or Name
 *
 * @return {CompositeType(id:string,name:string):AdsProject}
 */
(function (adsHost, organization, project) {
    var adsProject = System.getModule("se.ts.ads").getAdsProject(adsHost, organization, project);

    if(adsProject != null) {
        return adsProject;
    }

    throw new Error(`ADS Project ${project} was not found`);
});
