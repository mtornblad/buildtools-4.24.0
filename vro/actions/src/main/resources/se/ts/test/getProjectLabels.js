/**
 * @param {string} projectId
 * @param {VCFA:Host} vcfaHost - Optional VCFA Host
 *
 * @return {Properties}
 * @tag project
 * @tag labels
 */
(function (projectId, vcfaHost) {
    const labelPrefix = 'label:';
    const properties = System.getModule("se.ts.test").getProjectPropertiesById(projectId,vcfaHost);
    System.log(JSON.stringify(properties,null,2));

    if(properties === undefined || properties === null) {
        return {};
    }

    const labels = Object
        .keys(properties)
        .filter(k => k.startsWith(labelPrefix))
        .reduce((obj,key) => {
            obj[key.substr(labelPrefix.length)] = properties[key];
            return obj;
        },{});
    System.debug(JSON.stringify(labels,null,2));
    return new Properties(labels);
});
