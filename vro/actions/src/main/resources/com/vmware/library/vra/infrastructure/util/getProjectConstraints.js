/**
 * Get project constraints by constraints type
 * @param {VRA:Project} project - VMware Cloud Foundation Automation Project
 * @param {string} constraintsType
 *
 * @return {Array/Properties}
 */
(function (project, constraintsType) {
    var result = new Array();

    if (!project || !constraintsType || !project.constraintsExtension) {
        return result;
    }

    var constraints = JSON.parse(project.constraintsExtension);

    var constraintJson = constraints[constraintsType];
    if (constraintJson) {
        for (var index in constraintJson) {
            var expression = JSON.parse(JSON.stringify(constraintJson[index])).expression;
            var isHard = JSON.parse(JSON.stringify(constraintJson[index])).mandatory;
            result.push({
                "tag": expression + (isHard ? ":hard:" : ":soft:")
            });
        }
    }
    return result;
});
