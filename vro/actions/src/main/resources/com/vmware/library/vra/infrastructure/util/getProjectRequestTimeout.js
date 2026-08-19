/**
 * Get the request timeout value of a project
 * @param {string} timeoutInput
 *
 * @return {string}
 */
(function (timeoutInput) {
    var timeoutOutput = "";

    if (!timeoutInput || isNaN(timeoutInput) || timeoutInput <= 0) {
        return timeoutOutput;
    }

    if (timeoutInput >= 86400) {
        var days = (timeoutInput / 60) / 60;
        if (timeoutInput % 86400 == 0) {
            timeoutOutput = timeoutInput / 86400 + "d";
            return timeoutOutput;
        }
    }

    if (timeoutInput >= 3600) {
        var hours = timeoutInput / 60;
        if (timeoutInput % 3600 == 0) {
            timeoutOutput = timeoutInput / 3600 + "h";
            return timeoutOutput;
        }
    }
    if (timeoutInput >= 60) {
        var minutes = timeoutInput / 60;
        if (timeoutInput % 60 == 0) {
            timeoutOutput = timeoutInput / 60 + "m";
            return timeoutOutput;
        }
    }

    timeoutOutput = timeoutInput + "s"
    return timeoutOutput;
});
