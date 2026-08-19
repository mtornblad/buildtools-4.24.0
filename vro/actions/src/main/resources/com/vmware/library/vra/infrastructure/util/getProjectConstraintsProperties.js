/**
 * Prepares the final list of custom properties that needs to be associated with the project
 * @param {Array/CompositeType(tag:string):tag} selectedConstraints
 * @param {Array/string} newConstraints
 *
 * @return {Array/Properties}
 */
(function (selectedConstraints, newConstraints) {
    var result = new Array();

    if (selectedConstraints && selectedConstraints.length > 0) {
        for (var i = 0; i < selectedConstraints.length; i++) {
            addConstraint(selectedConstraints[i].tag, false, result);
        }
    }

    if (newConstraints && newConstraints.length > 0) {
        for (var j = 0; j < newConstraints.length; j++) {
            addConstraint(newConstraints[j], true, result);
        }
    }

    return result;

    function addConstraint(constraintString, isNewConstraint, result) {
        var constraintStringUpperCase = constraintString.toUpperCase();
        var soft = isNewConstraint ? ":SOFT" : ":SOFT:";
        var hard = isNewConstraint ? ":HARD" : ":HARD:";
        var subStrLen = isNewConstraint ? 5 : 6;

        var prop = new Properties();
        prop.value = true;
        prop.key = constraintString;

        var strLen = constraintString.length;
        if (strLen > subStrLen) {
            var softOrHardIndex = strLen - (isNewConstraint ? 5 : 6);
            var subString = constraintStringUpperCase.substring(softOrHardIndex);
            if (soft == subString) {
                //reset property key and value
                prop.value = false;
                prop.key = constraintString.substring(0, softOrHardIndex);
            } else if (hard == subString) {
                //reset property key
                prop.key = constraintString.substring(0, softOrHardIndex);
            }
        }
        result.push(prop);
        return result;
    }
});
