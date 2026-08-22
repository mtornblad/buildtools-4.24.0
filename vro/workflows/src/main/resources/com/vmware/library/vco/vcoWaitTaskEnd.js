/**
 * Wait for a remote workflow execution task to end.
 * 
 * Returns as a result the input token. Upon return the token is in one of the following states:
 * 
 * completed
 * failed
 * canceled
 * 
 * @param {VCO:RemoteWorkflowToken} token - The remote workflow execution task to wait for.
 * @param {number} pollRate - Polling rate for the task state in seconds.
 *
 * @return {string}
 */
(function (token, pollRate) {
	var tokenState;
	var tokenFinished;

	while(true) {
		tokenState = token.state;
		tokenFinished = (tokenState == "completed" || tokenState == "failed" || tokenState == "canceled");
		if(tokenFinished) {
			break;
		}
		System.sleep(pollRate * 1000);
	}

	return token;
});
