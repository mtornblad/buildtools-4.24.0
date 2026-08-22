/**
 * Stop a policy. If policy is not running, do nothing
 * @param {Policy} thePolicy - Policy to stop
 * @param {string} reason - Reason why stopping the policy
 *
 * @return {void}
 */
(function (thePolicy, reason) {
	if (reason == null) reason = "";
	thePolicy.stop(reason);
});
