/**
 * @param {VCFA:Project} project
 * @param {VCFA:Host} vcfaHost
 * @param {string} label
 *
 * @return {string}
 * @tag labels
 * @tag project
 */
(function (project, vcfaHost, label) {
    if(!label) {
        throw new Error(`Invlaid label ${label}`)
    }

    var labels = System.getModule("se.ts.test").getProjectLabels(project.id, vcfaHost);

    return labels.get(label);
});
